التشغيل
npm run dev
على النشر Vercel
1. إلى المشروع ارفع GitHub.
2. مع اربطه Vercel.
3. لوحة في البيئة متغيرات أضف Vercel.
4. انشر.
5. فّعل Cron Jobs.
WhatsApp
استخدم/api/webhook/whatsapp
فّعلWHATSAPP_VERIFY_TOKEN
فّعلMETA_APP_SECRET
Cron
/api/cron/send-notifications
/api/cron/cleanup-bookings
/api/cron/reset-weekly
مالحظات
استخدمSUPABASE_SERVICE_ROLE_KEYالخادم في فقط.
فّعل RLS الجداول على.
عبر تمر الحرجة الحجز عمليات كل اجعل RPC.
***
## أخيرة مالحظات
يجمع ألنه احترافي نظام إلنتاج جًدا مناسب التكوين هذا:
- **عبر **الحجز ذرّية RPC.
- **تنبيهات WhatsApp** عبر Templates.
- **RLS** للحماية.
- **SSR session** عبر Supabase.
- **Cron Jobs** ]4_9^[]6_9^[]5_9^[]2_9^[]1_9^[ المجدولة للمهام.  
لملف نهائية مطابقة نسخة** لك أرسل أن التالية الرسالة في أستطيع ،أردت إذا `database.types.ts` + `pac
<span style="display:none">[^9_10][^9_11][^9_12][^9_13][^9_7][^9_8][^9_9]</span>
<div align="center">⁂</div>
[^9_1]: https://supabase.com/docs/guides/auth/server-side/creating-a-client
[^9_2]: https://supabase.com/docs/guides/auth/server-side
[^9_3]: https://supabase.com/docs/reference/swift/rpc
[^9_4]: https://developers.facebook.com/documentation/business-messaging/whatsapp/te
[^9_5]: https://supabase.com/features/row-level-security
[^9_6]: https://vercel.com/docs/cron-jobs/quickstart
[^9_7]: 1000629344.jpeg
[^9_8]: https://supabase.com/docs/reference/javascript/update
[^9_9]: https://stackoverflow.com/questions/77469713/get-text-of-template-message-wha
[^9_10]: https://supabase.com/docs/reference/javascript/v1/select
[^9_11]: https://github.com/orgs/supabase/discussions/21656
[^9_12]: https://github.com/gabrieldwight/Whatsapp-Business-Cloud-Api-Net/discussion
[^9_13]: https://supabase.com/docs/reference/dart/rpc
---
# لملف نهائية مطابقة نسخة ارسل `database.types.ts` + `package.json` + `tailwind.config.ts
إعدادات على اعتمدت .مشروعك داخل مباشرة للنسخ جاهزة ،المطلوبة للملفات **المطابقة النهائية النسخة** هذه 
## `types/database.types.ts`
```ts
export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          username: string;
          password_hash: string;
          full_name: string | null;
          role: "system_admin" | "receptionist";
          created_at: string;
        };
        Insert: {
          id?: string;
          username: string;
          password_hash: string;
          full_name?: string | null;
          role?: "system_admin" | "receptionist";
          created_at?: string;
        };
        Update: {
          id?: string;
          username?: string;
          password_hash?: string;
          full_name?: string | null;
          role?: "system_admin" | "receptionist";
          created_at?: string;
        };
      };
      doctors: {
        Row: {
          id: string;
          name: string;
          speciality: string;
          allow_second_week_booking: boolean;
          limit_two_patients_per_number: boolean;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          speciality: string;
          allow_second_week_booking?: boolean;
          limit_two_patients_per_number?: boolean;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          speciality?: string;
          allow_second_week_booking?: boolean;
          limit_two_patients_per_number?: boolean;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      doctor_schedules: {
        Row: {
          id: string;
          doctor_id: string;
          weekday: number;
          shift: "morning" | "evening";
          max_capacity: number;
          available_capacity: number;
          queue_counter: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          doctor_id: string;
          weekday: number;
          shift: "morning" | "evening";
          max_capacity: number;
          available_capacity?: number;
          queue_counter?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          doctor_id?: string;
          weekday?: number;
          shift?: "morning" | "evening";
          max_capacity?: number;
          available_capacity?: number;
          queue_counter?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      bookings: {
        Row: {
          id: string;
          doctor_id: string;
          schedule_id: string;
          patient_name: string;
          whatsapp_number: string;
          weekday: number;
          shift: "morning" | "evening";
          booking_date: string;
          queue_number: number;
          payment_status: "pending" | "paid" | "cancelled";
          created_at: string;
          paid_at: string | null;
          cancelled_at: string | null;
        };
        Insert: {
          id?: string;
          doctor_id: string;
          schedule_id: string;
          patient_name: string;
          whatsapp_number: string;
          weekday: number;
          shift: "morning" | "evening";
          booking_date: string;
          queue_number: number;
          payment_status?: "pending" | "paid" | "cancelled";
          created_at?: string;
          paid_at?: string | null;
          cancelled_at?: string | null;
        };
        Update: {
          id?: string;
          doctor_id?: string;
          schedule_id?: string;
          patient_name?: string;
          whatsapp_number?: string;
          weekday?: number;
          shift?: "morning" | "evening";
          booking_date?: string;
          queue_number?: number;
          payment_status?: "pending" | "paid" | "cancelled";
          created_at?: string;
          paid_at?: string | null;
          cancelled_at?: string | null;
        };
      };
      whatsapp_settings: {
        Row: {
          id: string;
          api_token: string | null;
          phone_number_id: string | null;
          business_phone_number: string | null;
          meta_app_secret: string | null;
          verify_token: string | null;
          yemen_country_code: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          api_token?: string | null;
          phone_number_id?: string | null;
          business_phone_number?: string | null;
          meta_app_secret?: string | null;
          verify_token?: string | null;
          yemen_country_code?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          api_token?: string | null;
          phone_number_id?: string | null;
          business_phone_number?: string | null;
          meta_app_secret?: string | null;
          verify_token?: string | null;
          yemen_country_code?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      bot_sessions: {
        Row: {
          id: string;
          whatsapp_number: string;
          current_step:
            | "idle"
            | "doctor_selected"
            | "shift_selected"
            | "date_selected"
            | "name_selected"
            | "confirmed";
          selected_doctor_id: string | null;
          selected_schedule_id: string | null;
          selected_shift: "morning" | "evening" | null;
          selected_booking_date: string | null;
          temp_patient_name: string | null;
          temp_patient_number: string | null;
          last_interaction_at: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          whatsapp_number: string;
          current_step?: "idle" | "doctor_selected" | "shift_selected" | "date_selec
          selected_doctor_id?: string | null;
          selected_schedule_id?: string | null;
          selected_shift?: "morning" | "evening" | null;
          selected_booking_date?: string | null;
          temp_patient_name?: string | null;
          temp_patient_number?: string | null;
          last_interaction_at?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          whatsapp_number?: string;
          current_step?: "idle" | "doctor_selected" | "shift_selected" | "date_selec
          selected_doctor_id?: string | null;
          selected_schedule_id?: string | null;
          selected_shift?: "morning" | "evening" | null;
          selected_booking_date?: string | null;
          temp_patient_name?: string | null;
          temp_patient_number?: string | null;
          last_interaction_at?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          booking_id: string;
          whatsapp_number: string;
          notification_type: string;
          scheduled_at: string;
          sent_at: string | null;
          status: string;
          payload: Record<string, unknown> | null;
          provider_message_id: string | null;
          error_message: string | null;
          retry_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          booking_id: string;
          whatsapp_number: string;
          notification_type: string;
          scheduled_at: string;
          sent_at?: string | null;
          status?: string;
          payload?: Record<string, unknown> | null;
          provider_message_id?: string | null;
          error_message?: string | null;
          retry_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          booking_id?: string;
          whatsapp_number?: string;
          notification_type?: string;
          scheduled_at?: string;
          sent_at?: string | null;
          status?: string;
          payload?: Record<string, unknown> | null;
          provider_message_id?: string | null;
          error_message?: string | null;
          retry_count?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      audit_logs: {
        Row: {
          id: string;
          actor_type: string;
          actor_id: string | null;
          action: string;
          entity_type: string;
          entity_id: string | null;
          before_data: Record<string, unknown> | null;
          after_data: Record<string, unknown> | null;
          metadata: Record<string, unknown> | null;
          created_at: string;
        };
      };
      webhook_logs: {
        Row: {
          id: string;
          direction: string;
          source: string;
          payload: Record<string, unknown>;
          status: string;
          error_message: string | null;
          created_at: string;
        };
      };
    };
  };
};