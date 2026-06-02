# Push Notification Flow

1. Mobile requests notification permission.
2. Expo/FCM push token is saved in `user_devices`.
3. When a message is sent, backend creates a notification record.
4. Notification worker sends FCM push to active devices except sender device.
5. Socket notification is emitted when recipient is online.
6. Mobile updates notification store and badge count.
