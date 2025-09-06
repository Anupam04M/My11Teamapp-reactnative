import { 
  KeyboardAvoidingView, 
  Platform, 
  Text, 
  View, 
  TextInput,  
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Dimensions
} from 'react-native';
import styles from "../../assets/styles/signup.style";
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import COLORS from '../../constants/colors';
import { useRouter } from "expo-router";
import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { isLoading, register } = useAuthStore();
  const router = useRouter();

  // 🔑 handle signup
  const handleSignup = async () => {
    if (!username || !email || !password) {
      Alert.alert("Validation Error", "All fields are required");
      return;
    }

    const result = await register(username, email, password);

    if (result.success) {
      Alert.alert("Success", "Account created successfully!", [
        { text: "OK", onPress: () => router.replace("/home") },
      ]);
    } else {
      Alert.alert("Signup Failed", result.error || "Something went wrong");
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <SafeAreaView style={styles.container}>
        {/* HEADER */}
        <View style={styles.topheader}>
          <View style={styles.headerIconsLeft}>
            <View style={styles.iconCircle}>
              <Ionicons name="person-circle" size={30} color="white" />
            </View>
          </View>
          <View style={styles.headerMiddle}>
            <MaterialCommunityIcons name="trophy" size={24} color="white" />
            <Text style={styles.headerText}>My11Team</Text>
          </View>
          <View style={styles.headerIconsRight}>
            <Ionicons name="notifications" size={24} color="white" />
            <Ionicons name="wallet" size={24} color="white" style={{ marginLeft: 15 }} />
            <Ionicons name="mail" size={24} color="white" style={{ marginLeft: 15 }} />
          </View>
        </View>
         


        {/* SIGNUP CARD */}
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.title}>Register</Text>
          </View>

          <View style={styles.formContainer}>
            {/* USERNAME INPUT */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Username</Text>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="person-outline"
                  size={20}
                  color={COLORS.primary}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="johndoe"
                  placeholderTextColor={COLORS.placeholderText}
                  value={username}
                  onChangeText={setUsername}
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* EMAIL INPUT */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="mail-outline"
                  size={20}
                  color={COLORS.primary}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="johndoe@gmail.com"
                  value={email}
                  placeholderTextColor={COLORS.placeholderText}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* PASSWORD INPUT */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color={COLORS.primary}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="******"
                  placeholderTextColor={COLORS.placeholderText}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeIcon}
                >
                  <Ionicons
                    name={showPassword ? "eye-outline" : "eye-off-outline"}
                    size={20}
                    color={COLORS.primary}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* SIGNUP BUTTON */}
            <TouchableOpacity style={styles.button} onPress={handleSignup} disabled={isLoading}>
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Sign Up</Text>
              )}
            </TouchableOpacity>

            {/* FOOTER */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account?</Text>
              <TouchableOpacity onPress={() => router.replace("/")}>
                <Text style={styles.link}>Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}
