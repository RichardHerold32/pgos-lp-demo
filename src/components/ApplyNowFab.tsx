"use client";

import { useEnquiry } from "@/components/EnquiryModal";
import Icon from "@/components/Icon";

/**
 * The floating "Apply Now" button, bottom right on every branch page; it opens the enquiry form popup.
 *
 * On page load it "loads" like a progress bar: three dots bounce on a deep green track while a gold bar
 * fills it from left to right, then the label settles in. After that a light keeps sweeping round its rim
 * and a soft gold halo pulses now and then. The animations are in globals.css (.apply-fab); visitors who
 * prefer reduced motion see the finished button, still.
 */
export default function ApplyNowFab() {
  const openEnquiry = useEnquiry();

  return (
    <button type="button" onClick={openEnquiry} className="apply-fab fixed bottom-5 right-5 z-[1040] max-sm:bottom-4 max-sm:right-4">
      <span className="apply-fab__body">
        <span className="apply-fab__fill" aria-hidden="true" />
        <span className="apply-fab__loader" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="apply-fab__label">
          <Icon name="GraduationCap" className="size-5 max-sm:size-[18px]" />
          Apply Now
        </span>
      </span>
    </button>
  );
}
