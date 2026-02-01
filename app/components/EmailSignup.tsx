'use client';

import { useState, FormEvent } from 'react';

interface EmailSignupProps {
  variant?: 'hero' | 'footer';
}

export default function EmailSignup({ variant = 'hero' }: EmailSignupProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch(
        'https://gmail.us9.list-manage.com/subscribe/post?u=98fd76b2d90f2ad3f0514f4f6&id=fc76fd6251&f_id=009f1be1f0',
        {
          method: 'POST',
          body: formData,
          mode: 'no-cors', // Mailchimp doesn't support CORS, but form will still work
        }
      );

      // With no-cors, we can't read the response, but if we get here, it likely worked
      setStatus('success');
      setMessage("Thanks! You're on the waitlist. 🎉");
      setEmail('');
      
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);
    } catch (error) {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);
    }
  };

  const isHero = variant === 'hero';
  const isFooter = variant === 'footer';

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto">
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="email"
          name="EMAIL"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          disabled={status === 'submitting'}
          className={`
            flex-1 px-6 py-4 rounded-lg border-2 focus:outline-none text-lg
            ${isHero ? 'border-gray-200 focus:border-rose-500' : 'border-white/30 bg-white/10 backdrop-blur text-white placeholder-white/60 focus:border-white'}
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
        />
        {/* Honeypot field - hidden from users, prevents bots */}
        <div style={{ position: 'absolute', left: '-5000px' }} aria-hidden="true">
          <input
            type="text"
            name="b_98fd76b2d90f2ad3f0514f4f6_fc76fd6251"
            tabIndex={-1}
            defaultValue=""
          />
        </div>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className={`
            px-8 py-4 font-semibold rounded-lg transition-colors text-lg whitespace-nowrap
            ${isHero ? 'bg-rose-600 text-white hover:bg-rose-700' : 'bg-white text-rose-600 hover:bg-gray-100'}
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
        >
          {status === 'submitting' ? 'Joining...' : 'Join Waitlist'}
        </button>
      </div>
      {message && (
        <p className={`mt-4 font-medium ${status === 'success' ? 'text-green-600' : 'text-red-600'}`}>
          {message}
        </p>
      )}
    </form>
  );
}
