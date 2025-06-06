import { pgTable, serial, text, varchar, timestamp, boolean, integer, decimal } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Users table for customer management
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  username: varchar('username', { length: 50 }).notNull().unique(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  firstName: varchar('first_name', { length: 100 }),
  lastName: varchar('last_name', { length: 100 }),
  phone: varchar('phone', { length: 20 }),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Email subscribers for newsletter
export const emailSubscribers = pgTable('email_subscribers', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  subscribedAt: timestamp('subscribed_at').defaultNow(),
  isActive: boolean('is_active').default(true),
  source: varchar('source', { length: 100 }).default('website'), // website, social, etc.
});

// Contact form submissions
export const contactSubmissions = pgTable('contact_submissions', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  message: text('message').notNull(),
  submittedAt: timestamp('submitted_at').defaultNow(),
  status: varchar('status', { length: 50 }).default('pending'), // pending, replied, resolved
});

// Services/Products offered
export const services = pgTable('services', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  price: decimal('price', { precision: 10, scale: 2 }),
  category: varchar('category', { length: 100 }), // fashion, digital, photoshoot
  isActive: boolean('is_active').default(true),
  featured: boolean('featured').default(false),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Service inquiries
export const serviceInquiries = pgTable('service_inquiries', {
  id: serial('id').primaryKey(),
  userId: integer('user_id'),
  serviceId: integer('service_id').notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  phone: varchar('phone', { length: 20 }),
  message: text('message'),
  status: varchar('status', { length: 50 }).default('new'), // new, contacted, converted, closed
  inquiredAt: timestamp('inquired_at').defaultNow(),
});

// Testimonials
export const testimonials = pgTable('testimonials', {
  id: serial('id').primaryKey(),
  userId: integer('user_id'),
  name: varchar('name', { length: 255 }).notNull(),
  title: varchar('title', { length: 255 }), // Digital Marketing Queen, etc.
  content: text('content').notNull(),
  rating: integer('rating').default(5),
  isApproved: boolean('is_approved').default(false),
  isFeatured: boolean('is_featured').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

// Download tracking for freebies
export const downloadTracking = pgTable('download_tracking', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull(),
  itemName: varchar('item_name', { length: 255 }).notNull(),
  downloadedAt: timestamp('downloaded_at').defaultNow(),
  ipAddress: varchar('ip_address', { length: 45 }),
});

// Analytics for website tracking
export const websiteAnalytics = pgTable('website_analytics', {
  id: serial('id').primaryKey(),
  pageUrl: varchar('page_url', { length: 500 }).notNull(),
  sessionId: varchar('session_id', { length: 255 }),
  userAgent: text('user_agent'),
  referrer: varchar('referrer', { length: 500 }),
  visitedAt: timestamp('visited_at').defaultNow(),
  timeOnPage: integer('time_on_page'), // seconds
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  serviceInquiries: many(serviceInquiries),
  testimonials: many(testimonials),
}));

export const servicesRelations = relations(services, ({ many }) => ({
  inquiries: many(serviceInquiries),
}));

export const serviceInquiriesRelations = relations(serviceInquiries, ({ one }) => ({
  user: one(users, {
    fields: [serviceInquiries.userId],
    references: [users.id],
  }),
  service: one(services, {
    fields: [serviceInquiries.serviceId],
    references: [services.id],
  }),
}));

export const testimonialsRelations = relations(testimonials, ({ one }) => ({
  user: one(users, {
    fields: [testimonials.userId],
    references: [users.id],
  }),
}));

// Type exports
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type EmailSubscriber = typeof emailSubscribers.$inferSelect;
export type InsertEmailSubscriber = typeof emailSubscribers.$inferInsert;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertContactSubmission = typeof contactSubmissions.$inferInsert;
export type Service = typeof services.$inferSelect;
export type InsertService = typeof services.$inferInsert;
export type ServiceInquiry = typeof serviceInquiries.$inferSelect;
export type InsertServiceInquiry = typeof serviceInquiries.$inferInsert;
export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = typeof testimonials.$inferInsert;
export type DownloadTracking = typeof downloadTracking.$inferSelect;
export type InsertDownloadTracking = typeof downloadTracking.$inferInsert;
export type WebsiteAnalytics = typeof websiteAnalytics.$inferSelect;
export type InsertWebsiteAnalytics = typeof websiteAnalytics.$inferInsert;