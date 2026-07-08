import { z } from "zod";

export const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export const apkSchema = z.object({
  name: z.string().min(2, "App name is required"),
  icon: z.string().min(1, "Icon or image is required"),
  version: z.string().min(1, "Version is required"),
  sizeLabel: z.string().min(1, "Size is required"),
  sizeInMb: z.coerce.number().positive("Size must be greater than zero"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  developer: z.string().min(2, "Developer is required"),
  category: z.string().min(1, "Category is required"),
  androidVersion: z.string().min(1, "Android version is required"),
  changelogText: z.string().min(5, "Add at least one changelog line"),
  apkFileName: z.string().min(1, "APK file is required"),
  downloadUrl: z.string().min(1, "APK file is required"),
  screenshots: z.array(z.string()).min(1, "Add at least one screenshot"),
  featured: z.boolean(),
  latest: z.boolean(),
});

export const linkSchema = z.object({
  title: z.string().min(2, "Website title is required"),
  url: z.string().min(3, "Website URL is required"),
  thumbnail: z.string().min(1, "Thumbnail is required"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  category: z.string().min(1, "Category is required"),
  tagsText: z.string().min(2, "Enter at least one tag"),
  featured: z.boolean(),
  latest: z.boolean(),
});

export const settingsSchema = z.object({
  siteName: z.string().min(2, "Site name is required"),
  logo: z.string().min(1, "Logo is required"),
  favicon: z.string().min(1, "Favicon is required"),
  primaryColor: z.string().min(4, "Primary color is required"),
  secondaryColor: z.string().min(4, "Secondary color is required"),
  footerText: z.string().min(5, "Footer text is required"),
  contactEmail: z.string().email("Enter a valid contact email"),
  contactLabel: z.string().min(2, "Contact label is required"),
  adminUsername: z.string().min(2, "Admin username is required"),
  adminPassword: z.string().min(6, "Admin password must be at least 6 characters"),
  popularThreshold: z.coerce.number().positive("Popular threshold must be positive"),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type ApkValues = z.infer<typeof apkSchema>;
export type LinkValues = z.infer<typeof linkSchema>;
export type SettingsValues = z.infer<typeof settingsSchema>;
