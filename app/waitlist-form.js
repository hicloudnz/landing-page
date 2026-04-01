"use client";

import { useState } from "react";

const initialState = {
  name: "",
  email: "",
  household: "",
};

export default function WaitlistForm() {
  const [formState, setFormState] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormState((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    setFormState(initialState);
  }

  return (
    <form className="waitlist-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input
          type="text"
          name="name"
          value={formState.name}
          onChange={handleChange}
          placeholder="Sam"
          autoComplete="name"
        />
      </label>
      <label>
        Email
        <input
          type="email"
          name="email"
          value={formState.email}
          onChange={handleChange}
          placeholder="sam@family.com"
          autoComplete="email"
          required
        />
      </label>
      <label>
        Household size
        <input
          type="text"
          name="household"
          value={formState.household}
          onChange={handleChange}
          placeholder="4 people"
          autoComplete="off"
        />
      </label>
      <button className="button button-primary button-full" type="submit">
        Join the waitlist
      </button>
      <p className={`form-note ${submitted ? "form-note-success" : ""}`}>
        {submitted
          ? "Thanks. This is a placeholder flow for now, but the UI is ready to connect to a real form backend."
          : "Placeholder form UI. Connect this to Formspree, ConvertKit, or your own API when you are ready."}
      </p>
    </form>
  );
}
