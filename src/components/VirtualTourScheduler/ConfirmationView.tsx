import React from 'react';
import { format } from 'date-fns';
import { Agent } from '../../data/agents';
import { mockProperties } from '../../data/mockProperties';

interface TimeSlot {
  id: string;
  time: Date;
  duration: number;
  agentId: string;
  available: boolean;
}

interface BookingData {
  propertyId: string;
  date: Date;
  timeSlot: TimeSlot | null;
  agent: Agent | null;
  duration: number;
  name: string;
  email: string;
  phone: string;
  specialRequests: string;
  contactMethod: string;
  reminder: boolean;
}

interface ConfirmationViewProps {
  bookingData: BookingData;
  onReset: () => void;
}

const ConfirmationView: React.FC<ConfirmationViewProps> = ({ bookingData, onReset }) => {
  // Find the selected property
  const selectedProperty = mockProperties.find(
    (property) => property.id === bookingData.propertyId
  );

  // Generate a booking reference number
  const bookingReference = `VT-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Booking Confirmed!</h2>
        <p className="text-gray-600 mt-2">
          Your virtual tour has been scheduled successfully
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
          <div className="flex-grow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Booking Details</h3>
            
            <div className="space-y-4">
              <div className="flex">
                <div className="w-32 text-gray-500">Reference:</div>
                <div className="font-medium">#{bookingReference}</div>
              </div>
              
              {selectedProperty && (
                <div className="flex">
                  <div className="w-32 text-gray-500">Property:</div>
                  <div>
                    <div className="font-medium">{selectedProperty.title}</div>
                    <div className="text-gray-600">{selectedProperty.location}</div>
                  </div>
                </div>
              )}
              
              <div className="flex">
                <div className="w-32 text-gray-500">Date & Time:</div>
                <div>
                  <div className="font-medium">
                    {bookingData.timeSlot 
                      ? format(new Date(bookingData.timeSlot.time), "EEEE, MMMM d, yyyy 'at' h:mm a") 
                      : 'Not specified'}
                  </div>
                  <div className="text-gray-600">
                    Duration: {bookingData.duration} minutes
                  </div>
                </div>
              </div>
              
              {bookingData.agent && (
                <div className="flex">
                  <div className="w-32 text-gray-500">Agent:</div>
                  <div>
                    <div className="font-medium">{bookingData.agent.name}</div>
                    <div className="text-gray-600">{bookingData.agent.title}</div>
                  </div>
                </div>
              )}
              
              <div className="flex">
                <div className="w-32 text-gray-500">Your Details:</div>
                <div>
                  <div className="font-medium">{bookingData.name}</div>
                  <div className="text-gray-600">{bookingData.email}</div>
                  <div className="text-gray-600">{bookingData.phone}</div>
                </div>
              </div>
              
              {bookingData.specialRequests && (
                <div className="flex">
                  <div className="w-32 text-gray-500">Requests:</div>
                  <div className="text-gray-600">{bookingData.specialRequests}</div>
                </div>
              )}
            </div>
          </div>
          
          {selectedProperty && (
            <div className="flex-shrink-0">
              <img 
                src={selectedProperty.images[0]} 
                alt={selectedProperty.title} 
                className="w-48 h-32 object-cover rounded-lg shadow"
              />
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Add to Calendar</h3>
          <div className="flex flex-wrap justify-center gap-2">
            <button className="px-3 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors">
              Google
            </button>
            <button className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors">
              Outlook
            </button>
            <button className="px-3 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-200 transition-colors">
              iCal
            </button>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M18 6.414l-1.414-1.414L13 8.586 9.414 5 8 6.414l5.586 5.586L10 15.586 8.586 14 5 10.414 3.414 12 8 16.586l5.586-5.586L17 7.414l1-1z" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Confirmation Email</h3>
          <p className="text-gray-600 text-sm mb-3">
            A confirmation has been sent to {bookingData.email}
          </p>
          <button className="text-amber-600 font-medium text-sm hover:text-amber-700">
            Resend Email
          </button>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M15.545 6.545a1.5 1.5 0 010 2.121l-5.5 5.5a1.5 1.5 0 01-2.121 0l-2.5-2.5a1.5 1.5 0 012.121-2.121l1.44 1.44 4.44-4.44a1.5 1.5 0 012.121 0z" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Share Booking</h3>
          <button className="flex items-center justify-center w-full px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.2 14.78l-2.17-.73c-.3-.1-.67-.1-.97 0l-3.1 1.03c-1.1.37-2.17-.7-1.8-1.8l1.03-3.1c.1-.3.1-.67 0-.97l-.73-2.17c-.25-.75.75-1.75 1.5-1.5l2.17.73c.3.1.67.1.97 0l3.1-1.03c1.1-.37 2.17.7 1.8 1.8l-1.03 3.1c-.1.3-.1.67 0 .97l.73 2.17c.25.75-.75 1.75-1.5 1.5zM10 16.5c0 .28.22.5.5.5h7c.28 0 .5-.22.5-.5v-11c0-.28-.22-.5-.5-.5h-7c-.28 0-.5.22-.5.5v11z"/>
            </svg>
            Share via WhatsApp
          </button>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={onReset}
          className="px-6 py-3 bg-amber-500 text-white rounded-lg font-medium hover:bg-amber-600 shadow-md hover:shadow-lg transition-all"
        >
          Schedule Another Tour
        </button>
        
        <p className="mt-4 text-gray-600 text-sm">
          Need to make changes? Contact us at <a href="mailto:support@luxuryrealestate.com" className="text-amber-600 hover:underline">support@luxuryrealestate.com</a>
        </p>
      </div>
    </div>
  );
};

export default ConfirmationView;