
"use client";

import { useState, useRef, useEffect, useActionState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getEmpatheticResponseAction } from "@/lib/actions";
import type { Message } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sparkles, User, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const chatSchema = z.object({
  message: z.string().min(1, "Message cannot be empty."),
});

type ChatFormValues = z.infer<typeof chatSchema>;

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm MindSpark, your friendly companion. How are you feeling today? Feel free to share anything that's on your mind.",
    },
  ]);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const form = useForm<ChatFormValues>({
    resolver: zodResolver(chatSchema),
    defaultValues: { message: "" },
  });

  const [formState, formAction] = useActionState(getEmpatheticResponseAction, {
    response: "",
    isCrisis: false,
    crisisResponse: undefined,
    error: undefined,
  });

  const { isSubmitting } = form.formState;

  useEffect(() => {
    if (formState.response) {
      const assistantMessage: Message = { 
        id: Date.now().toString(), 
        role: "assistant", 
        content: formState.response as string,
        isCrisis: formState.isCrisis,
        crisisResponse: formState.crisisResponse,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }
  }, [formState]);
  
  useEffect(() => {
    // Autofocus on the input when the component mounts
    inputRef.current?.focus();
  }, []);
  
  useEffect(() => {
    // Scroll to the bottom whenever messages change
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTo({
                top: viewport.scrollHeight,
                behavior: "smooth"
            });
        }
    }
    // Refocus the input after the assistant has responded
    if (!isSubmitting) {
      inputRef.current?.focus();
    }
  }, [messages, isSubmitting]);


  const onSubmit = (data: ChatFormValues) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), role: "user", content: data.message },
    ]);
    form.reset();
  };

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto">
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex items-start gap-3",
                message.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {message.role === "assistant" && (
                <Avatar className="w-8 h-8 bg-primary text-primary-foreground">
                  <AvatarFallback>
                    <Sparkles className="w-5 h-5" />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  "max-w-md rounded-lg p-3 text-sm",
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card"
                )}
              >
                <p>{message.content}</p>
                {message.isCrisis && message.crisisResponse && (
                  <Alert variant="destructive" className="mt-4">
                    <TriangleAlert className="h-4 w-4" />
                    <AlertTitle>Immediate Support Available</AlertTitle>
                    <AlertDescription>
                     {message.crisisResponse}
                    </AlertDescription>
                  </Alert>
                )}
              </div>
              {message.role === "user" && (
                <Avatar className="w-8 h-8">
                  <AvatarFallback>
                    <User className="w-5 h-5" />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isSubmitting && (
             <div className="flex items-start gap-3 justify-start">
                <Avatar className="w-8 h-8 bg-primary text-primary-foreground">
                  <AvatarFallback>
                    <Sparkles className="w-5 h-5" />
                  </AvatarFallback>
                </Avatar>
                <div className="max-w-md rounded-lg p-3 text-sm bg-card">
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-0"></span>
                        <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-150"></span>
                        <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-300"></span>
                    </div>
                </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 bg-background border-t">
        <Form {...form}>
          <form action={formAction} onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2">
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Input placeholder="Type your message..." {...field} ref={inputRef} disabled={isSubmitting} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isSubmitting}>Send</Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
