import { MapPin, Clock, Phone, Mail } from "lucide-react";

export default function Contact({ dict, navTitle }: { dict: any, navTitle: string }) {
  return (
    <section id="contact" className="py-24 bg-white w-full border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h4 className="text-accent font-bold uppercase tracking-widest text-sm mb-2">{navTitle}</h4>
            <h2 className="text-4xl font-serif font-bold text-primary mb-6">{dict.title}</h2>
            <div className="w-20 h-1.5 bg-accent mb-10 rounded-full"></div>
            
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mr-6">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-stone-900 mb-1">Location</h4>
                  <p className="text-stone-600">{dict.address}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mr-6">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-stone-900 mb-1">Hours</h4>
                  <p className="text-stone-600">{dict.timings}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mr-6">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-stone-900 mb-1">Phone</h4>
                  <p className="text-stone-600">{dict.phone}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mr-6">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-stone-900 mb-1">Email</h4>
                  <p className="text-stone-600">{dict.email}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="h-[400px] lg:h-auto rounded-3xl overflow-hidden shadow-lg border border-stone-200">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15696.536967733226!2d76.32688035!3d10.3310065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7faf2ceea558b%3A0x6b4fb6c1f1ec3c80!2sAnnanad%2C%20Kerala!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
