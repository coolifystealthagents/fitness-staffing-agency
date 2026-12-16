"use client";
import {usePathname} from "next/navigation";
import Script from "next/script";
export default function Reader17(){
 const path=(usePathname()||"").replace(/\/$/,"");
 return ["/services/member-onboarding-support", "/services/fitness-back-office", "/services/class-schedule-support", "/services/trainer-records", "/services/member-support", "/services/fitness-lead-follow-up", "/services/studio-event-coordination", "/services/membership-admin"].includes(path)?<><link rel="stylesheet" href="/service-media/guide17.css"/><Script src="/service-media/reader17.js" strategy="afterInteractive" /></>:null;
}
