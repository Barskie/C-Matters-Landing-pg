import { 
  users, 
  emailSubscribers, 
  contactSubmissions, 
  services, 
  serviceInquiries, 
  testimonials, 
  downloadTracking, 
  websiteAnalytics,
  type User, 
  type InsertUser,
  type EmailSubscriber,
  type InsertEmailSubscriber,
  type ContactSubmission,
  type InsertContactSubmission,
  type Service,
  type InsertService,
  type ServiceInquiry,
  type InsertServiceInquiry,
  type Testimonial,
  type InsertTestimonial,
  type DownloadTracking,
  type InsertDownloadTracking,
  type WebsiteAnalytics,
  type InsertWebsiteAnalytics
} from "../shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  // User management
  getUser(id: number): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(insertUser: InsertUser): Promise<User>;
  
  // Email subscribers
  addEmailSubscriber(email: string, source?: string): Promise<EmailSubscriber>;
  getEmailSubscribers(): Promise<EmailSubscriber[]>;
  
  // Contact submissions
  addContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
  
  // Services
  getServices(): Promise<Service[]>;
  getFeaturedServices(): Promise<Service[]>;
  addService(service: InsertService): Promise<Service>;
  
  // Service inquiries
  addServiceInquiry(inquiry: InsertServiceInquiry): Promise<ServiceInquiry>;
  getServiceInquiries(): Promise<ServiceInquiry[]>;
  
  // Testimonials
  getApprovedTestimonials(): Promise<Testimonial[]>;
  getFeaturedTestimonials(): Promise<Testimonial[]>;
  addTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  
  // Download tracking
  trackDownload(download: InsertDownloadTracking): Promise<DownloadTracking>;
  
  // Analytics
  trackPageVisit(analytics: InsertWebsiteAnalytics): Promise<WebsiteAnalytics>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async addEmailSubscriber(email: string, source: string = 'website'): Promise<EmailSubscriber> {
    const [subscriber] = await db
      .insert(emailSubscribers)
      .values({ email, source })
      .returning()
      .onConflictDoNothing();
    return subscriber;
  }

  async getEmailSubscribers(): Promise<EmailSubscriber[]> {
    return await db
      .select()
      .from(emailSubscribers)
      .where(eq(emailSubscribers.isActive, true))
      .orderBy(desc(emailSubscribers.subscribedAt));
  }

  async addContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const [contact] = await db
      .insert(contactSubmissions)
      .values(submission)
      .returning();
    return contact;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return await db
      .select()
      .from(contactSubmissions)
      .orderBy(desc(contactSubmissions.submittedAt));
  }

  async getServices(): Promise<Service[]> {
    return await db
      .select()
      .from(services)
      .where(eq(services.isActive, true))
      .orderBy(desc(services.featured), desc(services.createdAt));
  }

  async getFeaturedServices(): Promise<Service[]> {
    return await db
      .select()
      .from(services)
      .where(and(eq(services.isActive, true), eq(services.featured, true)))
      .orderBy(desc(services.createdAt));
  }

  async addService(service: InsertService): Promise<Service> {
    const [newService] = await db
      .insert(services)
      .values(service)
      .returning();
    return newService;
  }

  async addServiceInquiry(inquiry: InsertServiceInquiry): Promise<ServiceInquiry> {
    const [newInquiry] = await db
      .insert(serviceInquiries)
      .values(inquiry)
      .returning();
    return newInquiry;
  }

  async getServiceInquiries(): Promise<ServiceInquiry[]> {
    return await db
      .select()
      .from(serviceInquiries)
      .orderBy(desc(serviceInquiries.inquiredAt));
  }

  async getApprovedTestimonials(): Promise<Testimonial[]> {
    return await db
      .select()
      .from(testimonials)
      .where(eq(testimonials.isApproved, true))
      .orderBy(desc(testimonials.isFeatured), desc(testimonials.createdAt));
  }

  async getFeaturedTestimonials(): Promise<Testimonial[]> {
    return await db
      .select()
      .from(testimonials)
      .where(and(eq(testimonials.isApproved, true), eq(testimonials.isFeatured, true)))
      .orderBy(desc(testimonials.createdAt));
  }

  async addTestimonial(testimonial: InsertTestimonial): Promise<Testimonial> {
    const [newTestimonial] = await db
      .insert(testimonials)
      .values(testimonial)
      .returning();
    return newTestimonial;
  }

  async trackDownload(download: InsertDownloadTracking): Promise<DownloadTracking> {
    const [tracking] = await db
      .insert(downloadTracking)
      .values(download)
      .returning();
    return tracking;
  }

  async trackPageVisit(analytics: InsertWebsiteAnalytics): Promise<WebsiteAnalytics> {
    const [visit] = await db
      .insert(websiteAnalytics)
      .values(analytics)
      .returning();
    return visit;
  }
}

export const storage = new DatabaseStorage();