export interface Database {
  public: {
    Tables: {
      events: {
        Row: {
          id: string;
          created_at: string;
          title: string;
          description: string | null;
          date: string;
          time: string;
          location: string;
          price: number;
          total_tickets: number;
          available_tickets: number;
          image_url: string | null;
          is_active: boolean;
        };
        Insert: {
          id?: string;
          created_at?: string;
          title: string;
          description?: string | null;
          date: string;
          time: string;
          location: string;
          price: number;
          total_tickets: number;
          available_tickets?: number;
          image_url?: string | null;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          created_at?: string;
          title?: string;
          description?: string | null;
          date?: string;
          time?: string;
          location?: string;
          price?: number;
          total_tickets?: number;
          available_tickets?: number;
          image_url?: string | null;
          is_active?: boolean;
        };
      };
      orders: {
        Row: {
          id: string;
          created_at: string;
          event_id: string;
          customer_email: string;
          customer_name: string;
          quantity: number;
          total_amount: number;
          stripe_payment_id: string | null;
          status: 'pending' | 'completed' | 'cancelled' | 'refunded';
        };
        Insert: {
          id?: string;
          created_at?: string;
          event_id: string;
          customer_email: string;
          customer_name: string;
          quantity: number;
          total_amount: number;
          stripe_payment_id?: string | null;
          status?: 'pending' | 'completed' | 'cancelled' | 'refunded';
        };
        Update: {
          id?: string;
          created_at?: string;
          event_id?: string;
          customer_email?: string;
          customer_name?: string;
          quantity?: number;
          total_amount?: number;
          stripe_payment_id?: string | null;
          status?: 'pending' | 'completed' | 'cancelled' | 'refunded';
        };
      };
    };
  };
}

export type Event = Database['public']['Tables']['events']['Row'];
export type EventInsert = Database['public']['Tables']['events']['Insert'];
export type Order = Database['public']['Tables']['orders']['Row'];
export type OrderInsert = Database['public']['Tables']['orders']['Insert'];
