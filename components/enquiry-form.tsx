'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { ArrowUpRight } from 'lucide-react';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/analytics';

const schema = z.object({
  name: z.string().min(2, 'Enter your name'),
  phone: z.string().regex(/^[+\d][\d\s-]{7,14}$/, 'Enter a valid phone number'),
  goal: z.string().min(1, 'Choose a fitness goal'),
  plan: z.string().min(1, 'Choose a membership'),
  contact: z.string().min(1, 'Choose a contact method'),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function EnquiryForm() {
  const [ready, setReady] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (values: FormData) => {
    const parsed = schema.safeParse(values);
    if (!parsed.success) return;
    const v = parsed.data;
    const msg = `Hi Classic Fitness, I'd like to enquire.\nName: ${v.name}\nPhone: ${v.phone}\nFitness goal: ${v.goal}\nMembership: ${v.plan}\nPreferred contact: ${v.contact}${v.message ? `\nMessage: ${v.message}` : ''}`;
    setReady(true);
    trackEvent('contact_form_submit', { goal: v.goal, plan: v.plan, method: v.contact });
    trackEvent('whatsapp_click', { location: 'contact_form' });
    window.open(generateWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <form className="enquiry-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-row">
        <label>
          Full name
          <input
            {...register('name', {
              validate: (v) => schema.shape.name.safeParse(v).success || 'Enter your name',
            })}
            placeholder="Your name"
            autoComplete="name"
          />
          {errors.name && <span className="field-error">{errors.name.message}</span>}
        </label>

        <label>
          Phone number
          <input
            {...register('phone', {
              validate: (v) =>
                schema.shape.phone.safeParse(v).success || 'Enter a valid phone number',
            })}
            placeholder="+91 98765 43210"
            inputMode="tel"
            autoComplete="tel"
          />
          {errors.phone && <span className="field-error">{errors.phone.message}</span>}
        </label>
      </div>

      <div className="form-row">
        <label>
          Fitness goal
          <select
            {...register('goal', {
              validate: (v) => schema.shape.goal.safeParse(v).success || 'Choose a fitness goal',
            })}
            defaultValue=""
          >
            <option value="" disabled>
              Select a goal
            </option>
            {[
              'Strength Training',
              'Weight Loss',
              'Muscle Gain',
              'Bodybuilding',
              'Personal Training (Gym or Home)',
              'Yoga / Flexibility',
              'Zumba / Kickboxing',
              'Diet Counselling',
              'Other',
            ].map((goal) => (
              <option key={goal} value={goal}>
                {goal}
              </option>
            ))}
          </select>
          {errors.goal && <span className="field-error">{errors.goal.message}</span>}
        </label>

        <label>
          Interested membership
          <select
            {...register('plan', {
              validate: (v) => schema.shape.plan.safeParse(v).success || 'Choose a membership',
            })}
            defaultValue=""
          >
            <option value="" disabled>
              Select a plan
            </option>
            {[
              'First month · ₹1,300',
              'Second month onwards · ₹1,000/month',
              '3 months · ₹2,700',
              'Pair membership (3 months) · ₹4,999',
              '6 months · ₹4,444',
              'Annual membership · ₹6,999',
              'Not sure yet',
            ].map((plan) => (
              <option key={plan} value={plan}>
                {plan}
              </option>
            ))}
          </select>
          {errors.plan && <span className="field-error">{errors.plan.message}</span>}
        </label>
      </div>

      <label>
        Preferred contact method
        <select
          {...register('contact', {
            validate: (v) =>
              schema.shape.contact.safeParse(v).success || 'Choose a contact method',
          })}
          defaultValue=""
        >
          <option value="" disabled>
            Choose how we reach you
          </option>
          <option value="WhatsApp">WhatsApp</option>
          <option value="Phone call">Phone call</option>
        </select>
        {errors.contact && <span className="field-error">{errors.contact.message}</span>}
      </label>

      <label>
        Anything else? (Optional)
        <textarea
          {...register('message')}
          rows={3}
          placeholder="Ask about batch timings, Saturday hours, or personal training"
        />
      </label>

      <button className="btn btn-accent" type="submit" style={{ alignSelf: 'flex-start' }}>
        <span>Continue on WhatsApp</span>
        <ArrowUpRight size={16} />
      </button>

      {ready && (
        <p className="form-status" role="status">
          WhatsApp has been opened with your prefilled enquiry. Send the message in WhatsApp to
          reach the Classic Fitness team.
        </p>
      )}
      <p className="form-note">
        This prepares a prefilled WhatsApp message. Nothing is submitted to a server until you send
        it in WhatsApp.
      </p>
    </form>
  );
}
