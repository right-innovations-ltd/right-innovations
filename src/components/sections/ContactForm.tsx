'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';

interface ContactFormProps {
  onSubmit?: (data: FormData) => void;
}

const ContactForm = ({ onSubmit }: ContactFormProps) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const serviceOptions = [
    { value: '', label: 'Select a service' },
    { value: 'ai-chatbots', label: 'AI Chatbots' },
    { value: 'ai-voice-agents', label: 'AI Voice Agents' },
    { value: 'workflow-automation', label: 'Workflow Automation' },
    { value: 'custom-ai-agents', label: 'Custom AI Agents' },
    { value: 'crm-integration', label: 'CRM & ERP Integration' },
    { value: 'whatsapp-automation', label: 'WhatsApp Automation' },
    { value: 'web-apps', label: 'AI-Powered Web Apps' },
    { value: 'consulting', label: 'AI Consulting & Strategy' },
    { value: 'analytics', label: 'Data Analytics & Dashboards' },
    { value: 'rpa', label: 'RPA / Business Process Automation' },
    { value: 'other', label: 'Other' }
  ];

  const budgetOptions = [
    { value: '', label: 'Select budget range' },
    { value: '2.5k-5k', label: '$2,500 - $5,000' },
    { value: '5k-10k', label: '$5,000 - $10,000' },
    { value: '10k-25k', label: '$10,000 - $25,000' },
    { value: '25k-50k', label: '$25,000 - $50,000' },
    { value: '50k-100k', label: '$50,000 - $100,000' },
    { value: '100k+', label: '$100,000+' }
  ];

  const validateForm = (formData: FormData) => {
    const newErrors: Record<string, string> = {};

    if (!formData.get('name')?.toString().trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.get('email')?.toString().trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.get('email')?.toString() || '')) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.get('company')?.toString().trim()) {
      newErrors.company = 'Company name is required';
    }
    if (!formData.get('service')?.toString()) {
      newErrors.service = 'Please select a service';
    }
    if (!formData.get('budget')?.toString()) {
      newErrors.budget = 'Please select a budget range';
    }
    if (!formData.get('message')?.toString().trim()) {
      newErrors.message = 'Message is required';
    }

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (onSubmit) {
      onSubmit(formData);
    }

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      e.currentTarget.reset();
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-green-500/10 border border-green-500/30 rounded-xl p-8 text-center"
      >
        <CheckCircle2 className="text-green-500 mx-auto mb-4" size={48} />
        <h3 className="text-xl font-semibold text-white mb-2">Message Sent!</h3>
        <p className="text-gray-400">We'll get back to you within 24 hours.</p>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          name="name"
          label="Full Name"
          placeholder="John Doe"
          error={errors.name}
          required
        />
        <Input
          name="email"
          type="email"
          label="Email Address"
          placeholder="john@company.com"
          error={errors.email}
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          name="company"
          label="Company Name"
          placeholder="Your Company"
          error={errors.company}
          required
        />
        <Input
          name="phone"
          type="tel"
          label="Phone / WhatsApp"
          placeholder="+1 (555) 123-4567"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Select
          name="service"
          label="Service Interested In"
          options={serviceOptions}
          error={errors.service}
          required
        />
        <Select
          name="budget"
          label="Budget Range"
          options={budgetOptions}
          error={errors.budget}
          required
        />
      </div>

      <Textarea
        name="message"
        label="Tell us about your project"
        placeholder="Describe your automation needs and goals..."
        error={errors.message}
        required
      />

      <Button type="submit" size="lg" className="w-full" isLoading={isSubmitting}>
        <Send className="mr-2" size={20} />
        Send Message
      </Button>
    </motion.form>
  );
};

export default ContactForm;
