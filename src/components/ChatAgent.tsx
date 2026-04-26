"use client";
import { useChat } from "@ai-sdk/react";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import styles from "./ChatAgent.module.css";

export default function ChatAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const { messages, sendMessage, status, error } = useChat();

  const isBusy = status === "submitted" || status === "streaming";

  const chatMessages = useMemo(() => {
    return messages
      .map((message) => {
        const text = message.parts
          .filter((part) => part.type === "text")
          .map((part) => part.text)
          .join("");
        return {
          id: message.id,
          role: message.role,
          text,
        };
      })
      .filter((message) => message.text.trim().length > 0);
  }, [messages]);

  useEffect(() => {
    if (!isOpen) return;
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [chatMessages, isBusy, isOpen]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedInput = input.trim();
    if (!trimmedInput || isBusy) return;

    sendMessage({ text: trimmedInput });
    setInput("");
  };

  return (
    <>
      <button
        type="button"
        aria-label={isOpen ? "Fermer le chat" : "Ouvrir le chat"}
        className={styles.trigger}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? "X" : "AI"}
      </button>

      {isOpen ? (
        <aside className={styles.panel} aria-label="Chat Sing Cloud">
          <header className={styles.header}>
            <h3 className={styles.title}>Assistant Sing Cloud</h3>
            <p className={styles.subtitle}>Support local Gabon</p>
          </header>

          <div className={styles.messages} ref={scrollRef}>
            {chatMessages.length === 0 ? (
              <div className={`${styles.bubble} ${styles.assistant}`}>
                Bonjour, je peux vous aider à choisir une offre Sing Cloud.
              </div>
            ) : null}

            {chatMessages.map((message) => (
              <div
                key={message.id}
                className={`${styles.bubble} ${
                  message.role === "user" ? styles.user : styles.assistant
                }`}
              >
                {message.text}
              </div>
            ))}

            {isBusy ? (
              <div className={`${styles.bubble} ${styles.assistant}`}>...</div>
            ) : null}
          </div>

          <form className={styles.footer} onSubmit={submit}>
            <textarea
              name="prompt"
              className={styles.input}
              placeholder="Ex: Je veux un VPS pour un e-commerce."
              value={input}
              onChange={(event) => setInput(event.currentTarget.value)}
              rows={2}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
            />

            <div className={styles.actions}>
              <span className={styles.hint}>Entrée pour envoyer</span>
              <button
                type="submit"
                className={styles.send}
                disabled={isBusy || input.trim().length === 0}
              >
                Envoyer
              </button>
            </div>

            {error ? (
              <p className={styles.error}>
                Erreur IA: impossible de générer la réponse.
              </p>
            ) : null}
          </form>
        </aside>
      ) : null}
    </>
  );
}
