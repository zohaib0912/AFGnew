import { z } from "zod";

export const servicePlanSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(7, "Valid phone number is required"),
  service: z.enum([
    "Integrated FM",
    "Hard FM",
    "Soft services",
    "Security personnel",
    "Security systems",
    "Water compliance",
    "Vacant property management",
    "Sustainability and energy",
  ]),
  email: z.string().email("Valid email is required"),
  message: z.string().min(10, "Please provide more details"),
});

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  company: z.string().optional(),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(7, "Valid phone number is required"),
  service: z.string().min(2, "Please select a service"),
  location: z.string().optional(),
  sites: z.string().optional(),
  message: z.string().min(10, "Please provide more details"),
  website: z.string().optional(),
  source: z.string().optional(),
});

export const quoteSchema = z.object({
  name: z.string().min(2, "Name is required"),
  company: z.string().min(2, "Company is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(7, "Valid phone number is required"),
  service: z.string().min(2, "Please select a service"),
  sector: z.string().optional(),
  location: z.string().min(2, "Location is required"),
  sites: z.string().optional(),
  startDate: z.string().optional(),
  frequency: z.string().optional(),
  message: z.string().min(10, "Please provide more details"),
  consent: z
    .boolean()
    .refine((value) => value === true, "Consent is required"),
  website: z.string().optional(),
  source: z.string().optional(),
});

export const vacancyApplicationSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  contactNumber: z.string().min(7, "Valid contact number is required"),
  email: z.string().email("Valid email is required"),
  postcode: z.string().min(3, "Postcode is required"),
  applyingFor: z.enum([
    "Cleaner",
    "Supervisor",
    "Operations",
    "Administration",
    "Other",
  ]),
  message: z.string().optional(),
});

export type ServicePlanInput = z.infer<typeof servicePlanSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type QuoteInput = z.infer<typeof quoteSchema>;
export type VacancyApplicationInput = z.infer<typeof vacancyApplicationSchema>;
