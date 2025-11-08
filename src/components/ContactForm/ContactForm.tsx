import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { mockProperties } from '../../data/mockProperties';
import { motion, AnimatePresence } from 'framer-motion';

// Define form data types
interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  propertyInterest: string;
  message: string;
  contactMethod: 'email' | 'phone' | 'whatsapp';
  bestTime: string;
  specialRequests?: string | undefined;
}



// Validation schema
const schema = yup.object({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Invalid email format').required('Email is required'),
  phone: yup.string().required('Phone number is required').matches(
    /^[+]?[1-9][\d]{0,15}$/,
    'Invalid phone number format'
  ),
  propertyInterest: yup.string().required('Please select a property of interest'),
  message: yup.string().required('Message is required'),
  contactMethod: yup.string().oneOf(['email', 'phone', 'whatsapp']).required('Please select a contact method'),
  bestTime: yup.string().required('Please specify the best time to contact you'),
  specialRequests: yup.string().optional(),
}).required();

const ContactForm: React.FC = () => {
  // State management
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Form setup
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    trigger,
    getValues,
    reset
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      propertyInterest: '',
      message: '',
      contactMethod: 'email',
      bestTime: '',
      specialRequests: undefined
    }
  });

  // Watch contact method for conditional validation
  const contactMethod = watch('contactMethod');

  // Check if device is mobile for WhatsApp redirect
  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent));
    };
    
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    
    return () => {
      window.removeEventListener('resize', checkIsMobile);
    };
  }, []);

  // Steps configuration
  const steps = [
    { id: 'personal', name: 'Personal Info' },
    { id: 'property', name: 'Property Interest' },
    { id: 'contact', name: 'Contact Preferences' },
    { id: 'message', name: 'Message' }
  ];

  // Handle step navigation
  const nextStep = async () => {
    const fieldsToValidate: (keyof ContactFormData)[] = [];
    
    switch (currentStep) {
      case 0:
        fieldsToValidate.push('firstName', 'lastName', 'email', 'phone');
        break;
      case 1:
        fieldsToValidate.push('propertyInterest');
        break;
      case 2:
        fieldsToValidate.push('contactMethod', 'bestTime');
        break;
      default:
        break;
    }
    
    const isValid = await trigger(fieldsToValidate);
    if (isValid && currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Handle form submission
  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitError(false);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate success
      console.log('Form submitted:', data);
      setSubmitSuccess(true);
      
      // Reset form after success
      // reset();
    } catch (err) {
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  // WhatsApp functionality
  const getWhatsAppLink = () => {
    const values = getValues();
    const message = `Hello, I'm interested in ${values.propertyInterest}. ${values.message}`;
    const phoneNumber = values.phone.replace(/\D/g, '');
    
    if (isMobile) {
      return `whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
    } else {
      return `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
    }
  };

  // Get property options for dropdown
  const propertyOptions = mockProperties.map(property => ({
    value: property.id,
    label: `${property.title} - ${property.location} ($${property.price.toLocaleString()})`
  }));

  // Render current step
  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                  First Name <span className="text-red-500">*</span>
                </label>
                <Controller
                  name="firstName"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      id="firstName"
                      type="text"
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:outline-none transition-colors ${
                        errors.firstName 
                          ? 'border-red-500 focus:ring-red-200' 
                          : 'border-gray-300 focus:ring-amber-200 focus:border-amber-500'
                      }`}
                      placeholder="John"
                    />
                  )}
                />
                {errors.firstName && (
                  <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
                )}
              </div>
              
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <Controller
                  name="lastName"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      id="lastName"
                      type="text"
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:outline-none transition-colors ${
                        errors.lastName 
                          ? 'border-red-500 focus:ring-red-200' 
                          : 'border-gray-300 focus:ring-amber-200 focus:border-amber-500'
                      }`}
                      placeholder="Doe"
                    />
                  )}
                />
                {errors.lastName && (
                  <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>
                )}
              </div>
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    id="email"
                    type="email"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:outline-none transition-colors ${
                      errors.email 
                        ? 'border-red-500 focus:ring-red-200' 
                        : 'border-gray-300 focus:ring-amber-200 focus:border-amber-500'
                    }`}
                    placeholder="john.doe@example.com"
                  />
                )}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                Phone <span className="text-red-500">*</span>
              </label>
              <Controller
                name="phone"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    id="phone"
                    type="tel"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:outline-none transition-colors ${
                      errors.phone 
                        ? 'border-red-500 focus:ring-red-200' 
                        : 'border-gray-300 focus:ring-amber-200 focus:border-amber-500'
                    }`}
                    placeholder="+1 (555) 123-4567"
                  />
                )}
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
              )}
            </div>
          </div>
        );
      
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label htmlFor="propertyInterest" className="block text-sm font-medium text-gray-700 mb-1">
                Property of Interest <span className="text-red-500">*</span>
              </label>
              <Controller
                name="propertyInterest"
                control={control}
                render={({ field }) => (
                  <select
                    {...field}
                    id="propertyInterest"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:outline-none transition-colors ${
                      errors.propertyInterest 
                        ? 'border-red-500 focus:ring-red-200' 
                        : 'border-gray-300 focus:ring-amber-200 focus:border-amber-500'
                    }`}
                  >
                    <option value="">Select a property</option>
                    {propertyOptions.map(property => (
                      <option key={property.value} value={property.label}>
                        {property.label}
                      </option>
                    ))}
                  </select>
                )}
              />
              {errors.propertyInterest && (
                <p className="mt-1 text-sm text-red-600">{errors.propertyInterest.message}</p>
              )}
            </div>
            
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <h3 className="text-amber-800 font-medium mb-2">Selected Property Preview</h3>
              {watch('propertyInterest') ? (
                <div className="text-sm text-gray-700">
                  {watch('propertyInterest')}
                </div>
              ) : (
                <p className="text-sm text-gray-500">Please select a property to see details</p>
              )}
            </div>
          </div>
        );
      
      case 2:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Preferred Contact Method <span className="text-red-500">*</span>
              </label>
              <Controller
                name="contactMethod"
                control={control}
                render={({ field }) => (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(['email', 'phone', 'whatsapp'] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => field.onChange(method)}
                        className={`py-3 px-4 rounded-lg border-2 text-center font-medium transition-all ${
                          field.value === method
                            ? 'border-amber-500 bg-amber-50 text-amber-700'
                            : 'border-gray-300 hover:border-amber-300'
                        }`}
                      >
                        {method.charAt(0).toUpperCase() + method.slice(1)}
                      </button>
                    ))}
                  </div>
                )}
              />
              {errors.contactMethod && (
                <p className="mt-1 text-sm text-red-600">{errors.contactMethod.message}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="bestTime" className="block text-sm font-medium text-gray-700 mb-1">
                Best Time to Contact <span className="text-red-500">*</span>
              </label>
              <Controller
                name="bestTime"
                control={control}
                render={({ field }) => (
                  <select
                    {...field}
                    id="bestTime"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:outline-none transition-colors ${
                      errors.bestTime 
                        ? 'border-red-500 focus:ring-red-200' 
                        : 'border-gray-300 focus:ring-amber-200 focus:border-amber-500'
                    }`}
                  >
                    <option value="">Select preferred time</option>
                    <option value="morning">Morning (9AM - 12PM)</option>
                    <option value="afternoon">Afternoon (12PM - 5PM)</option>
                    <option value="evening">Evening (5PM - 8PM)</option>
                    <option value="weekend">Weekend</option>
                    <option value="anytime">Anytime</option>
                  </select>
                )}
              />
              {errors.bestTime && (
                <p className="mt-1 text-sm text-red-600">{errors.bestTime.message}</p>
              )}
            </div>
            
            {contactMethod === 'whatsapp' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-50 border border-green-200 rounded-lg p-4"
              >
                <h3 className="text-green-800 font-medium mb-2">WhatsApp Integration</h3>
                <p className="text-sm text-gray-700 mb-3">
                  We'll send you a pre-filled WhatsApp message. You can also scan the QR code below to start chatting directly.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="bg-white p-2 rounded-lg border">
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-32 h-32 flex items-center justify-center">
                      <span className="text-xs text-gray-500">WhatsApp QR Code</span>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <a
                      href={getWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        );
      
      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Your Message <span className="text-red-500">*</span>
              </label>
              <Controller
                name="message"
                control={control}
                render={({ field }) => (
                  <textarea
                    {...field}
                    id="message"
                    rows={5}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:outline-none transition-colors ${
                      errors.message 
                        ? 'border-red-500 focus:ring-red-200' 
                        : 'border-gray-300 focus:ring-amber-200 focus:border-amber-500'
                    }`}
                    placeholder="Tell us more about your property interests..."
                  />
                )}
              />
              {errors.message && (
                <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="specialRequests" className="block text-sm font-medium text-gray-700 mb-1">
                Special Requests
              </label>
               <Controller
                 name="specialRequests"
                 control={control}
                 render={({ field }) => (
                   <textarea
                     {...field}
                     value={field.value || ''}
                     id="specialRequests"
                     rows={3}
                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-200 focus:border-amber-500 focus:outline-none transition-colors"
                     placeholder="Any special requirements or questions..."
                   />
                 )}
               />
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <h3 className="font-medium text-gray-900 mb-2">Review Your Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-600">Name:</p>
                  <p className="font-medium">{watch('firstName')} {watch('lastName')}</p>
                </div>
                <div>
                  <p className="text-gray-600">Contact:</p>
                  <p className="font-medium">{watch('email')} | {watch('phone')}</p>
                </div>
                <div>
                  <p className="text-gray-600">Property:</p>
                  <p className="font-medium">{watch('propertyInterest')}</p>
                </div>
                <div>
                  <p className="text-gray-600">Contact Method:</p>
                  <p className="font-medium capitalize">{watch('contactMethod')}</p>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  // Render success state
  if (submitSuccess) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-amber-500 to-amber-600 p-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white bg-opacity-20 mb-6">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Thank You!</h2>
          <p className="text-amber-100 text-lg">
            Your inquiry has been submitted successfully.
          </p>
        </div>
        
        <div className="p-8">
          <div className="text-center mb-8">
            <p className="text-gray-600 mb-6">
              We've received your property inquiry and will contact you shortly via your preferred method.
            </p>
            
            <div className="bg-amber-50 rounded-lg p-6 max-w-md mx-auto">
              <h3 className="font-medium text-amber-800 mb-3">Next Steps</h3>
              <ul className="text-left text-gray-700 space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="text-amber-500 mr-2">•</span>
                  <span>Our luxury property specialist will review your request</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-500 mr-2">•</span>
                  <span>We'll contact you during your preferred time</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-500 mr-2">•</span>
                  <span>Personalized property tour arrangements</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                setSubmitSuccess(false);
                setCurrentStep(0);
                reset();
              }}
              className="px-6 py-3 bg-amber-600 text-white font-medium rounded-lg hover:bg-amber-700 transition-colors"
            >
              Submit Another Inquiry
            </button>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              Back to Homepage
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-8">
        <h1 className="text-3xl font-bold mb-2">Luxury Property Inquiry</h1>
        <p className="text-gray-300">
          Connect with our exclusive property specialists
        </p>
      </div>
      
      {/* Progress Indicator */}
      <div className="px-8 pt-8">
        <div className="flex items-center justify-between relative">
          {/* Progress line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -z-10 transform -translate-y-1/2"></div>
          <div 
            className="absolute top-1/2 left-0 h-0.5 bg-amber-500 -z-10 transform -translate-y-1/2 transition-all duration-500"
            style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
          ></div>
          
          {steps.map((step, index) => (
            <div key={step.id} className="flex flex-col items-center relative z-10">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-all ${
                index <= currentStep 
                  ? 'bg-amber-500 text-white border-2 border-amber-500' 
                  : 'bg-white border-2 border-gray-300 text-gray-400'
              }`}>
                {index < currentStep ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                ) : (
                  <span className="font-medium">{index + 1}</span>
                )}
              </div>
              <span className={`text-xs font-medium text-center px-2 ${
                index <= currentStep ? 'text-amber-600' : 'text-gray-500'
              }`}>
                {step.name}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Form Content */}
      <form onSubmit={handleSubmit(onSubmit)} className="p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
        
        {/* Form Actions */}
        <div className="mt-10 flex flex-col sm:flex-row justify-between gap-4 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={prevStep}
            disabled={currentStep === 0}
            className={`px-6 py-3 font-medium rounded-lg transition-colors ${
              currentStep === 0
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Back
          </button>
          
          {currentStep < steps.length - 1 ? (
            <button
              type="button"
              onClick={nextStep}
              className="px-6 py-3 bg-amber-600 text-white font-medium rounded-lg hover:bg-amber-700 transition-colors"
            >
              Continue
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 bg-amber-600 text-white font-medium rounded-lg hover:bg-amber-700 transition-colors flex items-center justify-center disabled:opacity-75"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting...
                </>
              ) : (
                'Submit Inquiry'
              )}
            </button>
          )}
        </div>
        
        {/* Error Message */}
        {submitError && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <span className="text-red-800 font-medium">Submission failed. Please try again.</span>
            </div>
            <button
              type="button"
              onClick={() => setSubmitError(false)}
              className="mt-3 text-red-700 hover:text-red-800 text-sm font-medium"
            >
              Dismiss
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default ContactForm;