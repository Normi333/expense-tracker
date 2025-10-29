import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export class NotificationService {
  static async requestPermissions(): Promise<boolean> {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      console.log("Failed to get push token for push notification!");
      return false;
    }

    if (Platform.OS === "android") {
      Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#FF231F7C",
      });
    }

    return true;
  }

  static async scheduleDailyReminder(): Promise<void> {
    try {
      // Cancel existing notifications
      await Notifications.cancelAllScheduledNotificationsAsync();

      // Schedule daily reminder at 8 PM
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Expense Tracker 💰",
          body: "Hey there! 👋 Don't forget to log your expenses today!",
          sound: "default",
        },
        trigger: {
          hour: 20,
          minute: 0,
          repeats: true,
        } as any,
      });

      console.log("Daily reminder scheduled successfully");
    } catch (error) {
      console.error("Error scheduling notification:", error);
    }
  }

  static async cancelAllNotifications(): Promise<void> {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }

  static async sendInstantNotification(
    title: string,
    body: string
  ): Promise<void> {
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        sound: "default",
      },
      trigger: null, // Send immediately
    });
  }
}

// Initialize notification service
export const initializeNotifications = async () => {
  const hasPermission = await NotificationService.requestPermissions();
  if (hasPermission) {
    await NotificationService.scheduleDailyReminder();
  }
};
