import { storage } from './storage';

// Email subscription endpoint
export async function handleEmailSubscription(email: string, source: string = 'website') {
  try {
    const subscriber = await storage.addEmailSubscriber(email, source);
    return { success: true, message: 'Successfully subscribed to newsletter!', data: subscriber };
  } catch (error) {
    console.error('Email subscription error:', error);
    return { success: false, message: 'Email already subscribed or invalid.' };
  }
}

// Contact form submission
export async function handleContactSubmission(name: string, email: string, message: string) {
  try {
    const submission = await storage.addContactSubmission({ name, email, message });
    return { success: true, message: 'Message sent successfully!', data: submission };
  } catch (error) {
    console.error('Contact submission error:', error);
    return { success: false, message: 'Failed to send message. Please try again.' };
  }
}

// Service inquiry
export async function handleServiceInquiry(
  serviceId: number, 
  name: string, 
  email: string, 
  phone?: string, 
  message?: string
) {
  try {
    const inquiry = await storage.addServiceInquiry({
      serviceId,
      name,
      email,
      phone,
      message
    });
    return { success: true, message: 'Service inquiry submitted!', data: inquiry };
  } catch (error) {
    console.error('Service inquiry error:', error);
    return { success: false, message: 'Failed to submit inquiry. Please try again.' };
  }
}

// Get services for display
export async function getServices() {
  try {
    const services = await storage.getServices();
    return { success: true, data: services };
  } catch (error) {
    console.error('Get services error:', error);
    return { success: false, message: 'Failed to load services.' };
  }
}

// Get testimonials
export async function getTestimonials() {
  try {
    const testimonials = await storage.getApprovedTestimonials();
    return { success: true, data: testimonials };
  } catch (error) {
    console.error('Get testimonials error:', error);
    return { success: false, message: 'Failed to load testimonials.' };
  }
}

// Track downloads
export async function trackDownload(email: string, itemName: string, ipAddress?: string) {
  try {
    const download = await storage.trackDownload({ email, itemName, ipAddress });
    return { success: true, data: download };
  } catch (error) {
    console.error('Download tracking error:', error);
    return { success: false, message: 'Failed to track download.' };
  }
}

// Track page visits
export async function trackPageVisit(
  pageUrl: string,
  sessionId?: string,
  userAgent?: string,
  referrer?: string,
  timeOnPage?: number
) {
  try {
    const visit = await storage.trackPageVisit({
      pageUrl,
      sessionId,
      userAgent,
      referrer,
      timeOnPage
    });
    return { success: true, data: visit };
  } catch (error) {
    console.error('Page visit tracking error:', error);
    return { success: false, message: 'Failed to track visit.' };
  }
}