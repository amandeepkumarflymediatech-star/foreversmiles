"use client";

import React, { useState } from "react";
import { MinusIcon, PlusIcon } from "@/components/Icons";

export interface FaqItem {
  question: string;
  answerHtml: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <div className="faq-accordion">
      {items.map((item, idx) => {
        const isActive = activeIndex === idx;
        return (
          <div
            key={idx}
            className={`faq-item${isActive ? " faq-item-active" : ""}`}
          >
            <button
              type="button"
              className="faq-question"
              aria-expanded={isActive}
              onClick={() => setActiveIndex(isActive ? null : idx)}
            >
              <span>{item.question}</span>
              <span className="faq-icon" aria-hidden="true">
                {isActive ? <MinusIcon /> : <PlusIcon />}
              </span>
            </button>
            <div className="faq-answer">
              <div dangerouslySetInnerHTML={{ __html: item.answerHtml }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
