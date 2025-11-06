/* eslint-disable no-console */
export const MQTT_SERVICE = 'localhost';
export const MQTT_PORT = 1883;
export const MQTT_USERNAME = 'admin';
export const MQTT_PASSWORD = 'Otq125225';
export const MQTT_CLIENTID = 'mqtt-test';

import mqtt from 'mqtt';
import { MqttClient, OnMessageCallback } from 'mqtt';

class MQTT {
    // mqtt地址
    url: string;
    // 订阅主题/QOS/CLIENTID
    subscription : any
    client!:MqttClient;

    constructor(url: string, subscription : any) {
        this.url = url;
        this.subscription = subscription;
    }

    // 初始化mqtt
    init() {
        const options = {
            host: MQTT_SERVICE,
            port: MQTT_PORT,
            endpoint: '/mqtt',
            // 保留会话
            clean: true,
            // 超时时间
            connectTimeout: 5000,
            // 重连时间间隔
            reconnectPeriod: 5000,
            // 认证信息
            clientId: MQTT_CLIENTID,
            username: MQTT_USERNAME,
            password: MQTT_PASSWORD,
        };
        
        this.client = mqtt.connect(this.url, options);
        this.client.on('error', (error: any) => {
            console.error('[MQTT]错误:', error);
        });

        this.client.on('reconnect', (error: Error) => {
            console.error('[MQTT]重连失败:', error);
        });
    }

    // 连接
    link() {
        this.client.on('connect', () => {
            // 连接成功，订阅
            this.subscribe();
        });
    }

    // 结束链接
    over() {
        if (this.client.connected) {
            try {
                this.client.end(false, () => {
                    console.log('[MQTT]退出成功');
                });
            } catch (error){
                console.error('[MQTT]退出错误:', error);
            }
        }
    }

    // 订阅主题
    subscribe() {
        const { topic, qos } = this.subscription.value;
        this.client.subscribe(topic, { qos }, (error: Error, granted: mqtt.ISubscriptionGrant[]) => {
            if (!error) {
                console.log('[MQTT]订阅成功:', granted);
            } else {
                console.warn('[MQTT]订阅失败:', error);
            }
        });
    } 

    // 取消订阅
    unsubscribes() {
        const { topic, qos } = this.subscription.value;
        this.client.unsubscribe(topic, { qos }, (error) => {
            if (!error) {
                console.log(topic, '取消订阅成功');
            } else {
                console.log(topic, '取消订阅失败:', error);
            }
        });
    }

    // 发布消息
    publish(topic: string, payload: string) {
        const { qos } = this.subscription.value;
        this.client.publish(topic, payload, { qos }, (error) => {
            if (!error) {
                console.log(topic, '消息发布成功:', payload);
            } else {
                console.log(topic, '消息发布失败:', error);
            }
        });
    }

    // 收到的消息
    get(callback: OnMessageCallback) {
        this.client.on('message', callback);
    }
}

export default MQTT;
