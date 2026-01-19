import { View} from "react-native";
import { Slot } from "expo-router";
import { AuthProvider } from "../API/context/AuthContext";

export default function Layout() {
  return (
<AuthProvider>
  
  <View style={{ flex: 1 }}>
        <Slot />
  </View>
</AuthProvider>
    );
}

