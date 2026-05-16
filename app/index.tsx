// Signin Page

//Imports 

import {
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  View,
  Platform,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";

//icons Import
import { Ionicons, FontAwesome } from "@expo/vector-icons";


import { SafeAreaView } from "react-native-safe-area-context";
import React, { useState } from "react";
import { Link } from "expo-router";


// Css colors
export const PRIMARY_GREEN = "#65fa1b";
export const BACKGROUND_LIGHT = "#F8F9FA";
export const TEXT_DARK = "#1A1A1A";
export const TEXT_LIGHT = "#7C7C7C";
export const INPUT_BG = "#FFFFFF";
export const BORDER_COLOR = "#E5E7EB";


const index = () => {
  // const router = useRouter();

  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView style={[styles.container]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Logo  */}
          <View style={styles.logoContainer}>
            <Image
              source={{
                uri: "https://th.bing.com/th/id/OIP.tyF0ptGHSr5MsKIMdUnIzQAAAA?w=169&h=173&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
              }}
              width={80}
              height={80}
              blurRadius={2}
              style={{ borderRadius: 10 }}
            />
          </View>

          {/* Form */}
          <View style={styles.formContainer} />
          <Text style={styles.label}>Email Id</Text>
          <View
            style={[
              styles.inputContainer,
              isEmailFocused || email ? styles.inputActive : null,
            ]}
          >
            <Ionicons
              name="mail-outline"
              size={20}
              color={isEmailFocused || email ? PRIMARY_GREEN : TEXT_LIGHT}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="yourmail@mail.com"
              placeholderTextColor={TEXT_LIGHT}
              value={email}
              onChangeText={setEmail}
              onFocus={() => {
                setIsEmailFocused(true);
              }}
              onBlur={() => {
                setIsEmailFocused(false);
              }}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {email.length > 0 && (
              <TouchableOpacity onPress={() => setEmail("")}>
                <Ionicons name="close-circle" size={18} color={TEXT_LIGHT} />
              </TouchableOpacity>
            )}
          </View>

          {/* password */}
          <Text style={styles.label}>Password</Text>

          <View
            style={[
              styles.inputContainer,
              isPasswordFocused || password ? styles.inputActive : null,
            ]}
          >
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color={isPasswordFocused || password ? PRIMARY_GREEN : TEXT_LIGHT}
              style={styles.inputIcon}
            />

            <TextInput
              style={styles.input}
              placeholder="Fill Password"
              placeholderTextColor={TEXT_LIGHT}
              value={password}
              onChangeText={setPassword}
              onFocus={() => setIsPasswordFocused(true)}
              onBlur={() => setIsPasswordFocused(false)}
              secureTextEntry={!showPassword}
            />

            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? "eye-outline" : "eye-off-outline"}
                size={20}
                color={TEXT_LIGHT}
              />
            </TouchableOpacity>
          </View>

          {/* Sign In  */}

          <TouchableOpacity style={styles.signInButton} activeOpacity={1}>
            <Text style={styles.signInButtonText}>Sign In</Text>
            <Ionicons
              name="arrow-forward"
              size={20}
              color="#FFF"
              style={styles.arrowIcon}
            />
          </TouchableOpacity>
          <View style={styles.socialContainer}>
            <TouchableOpacity style={styles.socialIcon}>
              <FontAwesome name="facebook" size={24} color="#1A1A1A" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon}>
              <FontAwesome name="google" size={24} color="#1A1A1A" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon}>
              <FontAwesome name="instagram" size={24} color="#1A1A1A" />
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Don't have an account?{" "}
              <Link href="./signup" style={styles.linkText}>
                  
                Sign Up.
              </Link>
            </Text>
            <Link href="/" asChild>
              <TouchableOpacity>
                <Text style={styles.forgotPassword}>Forgot your password?</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_LIGHT,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 20,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  logoIcon: {
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  logoPart: {
    position: "absolute",
    backgroundColor: PRIMARY_GREEN,
    borderRadius: 8,
  },
  logoPartV: {
    width: 14,
    height: 36,
  },
  logoPartH: {
    width: 36,
    height: 14,
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: TEXT_DARK,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: TEXT_LIGHT,
    textAlign: "center",
  },
  formContainer: {
    width: "100%",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: TEXT_DARK,
    marginBottom: 10,
    marginTop: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: INPUT_BG,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    paddingHorizontal: 15,
    height: 56,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  inputActive: {
    borderColor: PRIMARY_GREEN,
    borderWidth: 1.5,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: TEXT_DARK,
  },
  signInButton: {
    backgroundColor: PRIMARY_GREEN,
    borderRadius: 25,
    height: 56,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 35,
    shadowColor: PRIMARY_GREEN,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  signInButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  arrowIcon: {
    marginLeft: 10,
  },
  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 40,
    gap: 20,
  },
  socialIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 0,
    elevation: 0,
  },
  footer: {
    alignItems: "center",
    marginTop: 40,
  },
  footerText: {
    color: TEXT_LIGHT,
    fontSize: 14,
    marginBottom: 10,
  },
  linkText: {
    color: PRIMARY_GREEN,
    fontWeight: "bold",
  },
  forgotPassword: {
    color: PRIMARY_GREEN,
    fontSize: 14,
    fontWeight: "600",
  },
});
