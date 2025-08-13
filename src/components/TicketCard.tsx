'use client';

import { Event } from '@/types/database';
import { formatDistanceToNow } from 'date-fns';

interface TicketCardProps {
  event: Event;
  onPurchase: (eventId: string) => void;
  isPurchasing: boolean;
}

export function TicketCard({ event, onPurchase, isPurchasing }: TicketCardProps) {
  const availableTickets = event.total_tickets - event.sold_tickets;
  const isAvailable = availableTickets > 0;
  const eventDate = new Date(event.event_date);
  const isPastEvent = eventDate < new Date();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price / 100);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-semibold text-gray-900 line-clamp-2">
            {event.title}
          </h3>
          <span className="text-lg font-bold text-indigo-600 whitespace-nowrap ml-4">
            {formatPrice(event.price)}
          </span>
        </div>

        {event.description && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-3">
            {event.description}
          </p>
        )}

        <div className="space-y-2 text-sm text-gray-500 mb-4">
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>
              {eventDate.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>

          {event.location && (
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{event.location}</span>
            </div>
          )}

          <div className="flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
            </svg>
            <span>
              {availableTickets} of {event.total_tickets} tickets available
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span
            className={`px-2 py-1 text-xs font-medium rounded-full ${
              isPastEvent
                ? 'bg-gray-100 text-gray-600'
                : isAvailable
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}
          >
            {isPastEvent ? 'Event Ended' : isAvailable ? 'Available' : 'Sold Out'}
          </span>

          <button
            onClick={() => onPurchase(event.id)}
            disabled={!isAvailable || isPastEvent || isPurchasing}
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {isPurchasing ? 'Processing...' : 'Buy Ticket'}
          </button>
        </div>
      </div>
    </div>
  );
}
