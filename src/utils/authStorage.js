import AsyncStorage from "@react-native-async-storage/async-storage";

class AuthStorage {
  constructor(namespace = "auth") {
    this.namespace = namespace;
  }

  getAccessTokenKey() {
    return `${this.namespace}:accessToken`;
  }

  async getAccessToken() {
    const token = await AsyncStorage.getItem(this.getAccessTokenKey());
    return token;
  }

  async setAccessToken(accessToken) {
    await AsyncStorage.setItem(this.getAccessTokenKey(), accessToken);
  }

  async removeAccessToken() {
    await AsyncStorage.removeItem(this.getAccessTokenKey());
  }
}

export default AuthStorage;
