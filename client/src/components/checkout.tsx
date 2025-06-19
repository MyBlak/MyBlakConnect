import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { CreditCard, Lock, ArrowLeft } from "lucide-react";

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin + "/marketplace",
      },
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Payment Successful",
        description: "Thank you for supporting African artisans!",
      });
    }

    setIsProcessing(false);
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-2xl p-8">
      <div className="mb-6">
        <div className="flex items-center justify-center w-16 h-16 bg-burnt-orange rounded-full mx-auto mb-4">
          <CreditCard className="h-8 w-8 text-white" />
        </div>
        <h2 className="text-2xl font-display font-bold text-center text-dark-brown mb-2">
          Secure Checkout
        </h2>
        <p className="text-gray-600 text-center text-sm">
          Complete your purchase safely and securely
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="p-4 border border-gray-200 rounded-lg">
          <PaymentElement />
        </div>
        
        <div className="flex items-center justify-center text-sm text-gray-500 mb-4">
          <Lock className="h-4 w-4 mr-2" />
          Your payment information is secure and encrypted
        </div>

        <button 
          type="submit"
          disabled={!stripe || isProcessing}
          className="w-full bg-burnt-orange text-white py-4 rounded-lg font-semibold hover:bg-firebrick transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isProcessing ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
          ) : (
            <CreditCard className="h-5 w-5 mr-2" />
          )}
          {isProcessing ? 'Processing...' : 'Complete Purchase'}
        </button>

        <button 
          type="button"
          onClick={() => window.history.back()}
          className="w-full text-gray-600 py-2 rounded-lg font-medium hover:text-dark-brown transition-colors flex items-center justify-center"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Cart
        </button>
      </form>
    </div>
  );
};

interface CheckoutProps {
  cartItems: any[];
  totalAmount: number;
}

export default function Checkout({ cartItems, totalAmount }: CheckoutProps) {
  const [clientSecret, setClientSecret] = useState("");

  useEffect(() => {
    // Create PaymentIntent as soon as the component loads
    apiRequest("POST", "/api/create-payment-intent", { amount: totalAmount })
      .then((res) => res.json())
      .then((data) => {
        setClientSecret(data.clientSecret);
      });
  }, [totalAmount]);

  if (!clientSecret) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sandy-brown/5 to-burnt-orange/5 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-burnt-orange border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-gray-600">Preparing secure checkout...</p>
        </div>
      </div>
    );
  }

  // Make SURE to wrap the form in <Elements> which provides the stripe context.
  return (
    <div className="min-h-screen bg-gradient-to-br from-sandy-brown/5 to-burnt-orange/5 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          {/* Order Summary */}
          <div className="space-y-6">
            <h2 className="text-2xl font-display font-bold text-dark-brown">Order Summary</h2>
            
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="space-y-4">
                {cartItems.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 py-4 border-b border-gray-100 last:border-b-0">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden">
                      <img 
                        src={item.image || 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100'} 
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-dark-brown">{item.name}</h3>
                      <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-burnt-orange">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-dark-brown">Total</span>
                  <span className="text-2xl font-bold text-burnt-orange">${totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div>
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <CheckoutForm />
            </Elements>
          </div>
        </motion.div>
      </div>
    </div>
  );
}