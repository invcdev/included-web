"use client";

import { useState, useTransition } from "react";
import { setPageOnAction } from "@/app/admin/actions";
import styles from "@/app/admin/admin.module.css";

/**
 * One page's on/off switch on the admin's "Pages on the site" screen. It saves
 * as soon as it is flipped; if the save fails it flips back and says why.
 */
export function PageSwitch({ slug, label, initialOn }: { slug: string; label: string; initialOn: boolean }) {
  const [on, setOn] = useState(initialOn);
  const [error, setError] = useState<string | null>(null);
  const [saving, start] = useTransition();

  function flip() {
    const next = !on;
    setOn(next);
    setError(null);
    start(async () => {
      const result = await setPageOnAction(slug, next);
      if (!result.ok) {
        setOn(!next);
        setError(result.error);
      }
    });
  }

  return (
    <span className={styles.switchWrap}>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={`${label} is on the site`}
        className={styles.switch}
        onClick={flip}
        disabled={saving}
      >
        <span className={styles.switchKnob} aria-hidden="true" />
      </button>
      <span className={styles.switchState} aria-live="polite">
        {saving ? "Saving…" : on ? "On" : "Off"}
      </span>
      {error && (
        <span className={styles.switchError} role="alert">
          {error}
        </span>
      )}
    </span>
  );
}
