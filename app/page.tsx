"use client";
import React, { useState, useEffect, useRef } from "react";
import remarkGfm from "remark-gfm";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

import {
  X,
  MessageCircle,
  Send,
  Loader2,
  ArrowDownCircleIcon,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion"
import { useChat } from "@ai-sdk/react"

import LandingSections from "@/components/LandingSections";
import ReactMarkdown from "react-markdown";
export default function Chat() {

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showChatIcon, setShowChatIcon] = useState(false);
  const chatIconRef = useRef<HTMLButtonElement>(null)

  const {
    messages, input, handleInputChange, handleSubmit, isLoading, stop, reload, error
  } = useChat({ api: 'api/gemini' })

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowChatIcon(true)
      } else {
        setShowChatIcon(false);
        setIsChatOpen(false);
      }
    }

    handleScroll();

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    }
  }, [])


  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  }

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  return (
    <div className="flex flex-col min-h-screen">
      <LandingSections />
      <AnimatePresence>
        {showChatIcon && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-4 right-4 z-50"
          // onClick={toggleChat}
          >
            <Button ref={chatIconRef} onClick={toggleChat} size={"icon"} className="rounded-full size-14 p-2 shadow-lg">
              {!isChatOpen ? <MessageCircle className="size-12" /> : <ArrowDownCircleIcon />}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-4 z-50 w-[95%] md:w-[500px]"
          >
            <Card className="boarder-2">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                <CardTitle className="text-lg font-bold">
                  Chat with AI
                </CardTitle>
                <Button
                  onClick={toggleChat}
                  size={"sm"}
                  variant={"ghost"}
                  className="px-2 py-0 "
                >
                  <X className="size-4" />
                  <span className="sr-only">Close chat</span>
                </Button>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px] pr-4">
                  {messages.length === 0 && (
                    <div className="w-full mt-32 text-gray-500 items-center justify-center flex gap-3">
                      No message yet.
                    </div>
                  )}

                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`mb-4 ${message.role === "user" ? "text-right" : "text-left"}`}
                    >
                      <div className={`inline-block rounded-lg p-3 ${message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                        <ReactMarkdown
                          // eslint-disable-next-line react/no-children-prop
                          children={message.content}
                          remarkPlugins={[remarkGfm]}
                          components={{
                            // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any
                            code({ node, inline, className, children, ...props }: any) {
                              return inline ? (
                                <code className="bg-gray-200 px-1 rounded">{children}</code>
                              ) : (
                                <pre className="bg-gray-200 p-2 rounded">{children}</pre>
                              )
                            },
                            ul: ({ children }) => (
                              <ul className="list-disc list-inside ml-4 mb-2">{children}</ul>
                            ),
                            ol: ({ children }) => (
                              <ol className="list-decimal list-inside ml-4 mb-2">{children}</ol>
                            )
                          }}
                        />
                      </div>

                    </div>
                  ))}

                  {isLoading && (
                    <div className="w-full items-center flex justify-center gap-3">
                      <Loader2 className="animate-spin size-4 text-gray-500" />
                      <button className="underline" type="button" onClick={() => stop()}>
                        abort
                      </button>
                    </div>
                  )}

                  {error && (
                    <div className="w-full items-center flex justify-center gap-3">
                      <div className="text-red-800">An Error occurred.</div>
                      <button className="underline" type="button" onClick={() => reload()}>
                        Retry
                      </button>
                    </div>
                  )}

                  <div ref={scrollRef}></div>

                </ScrollArea>
              </CardContent>
              <CardFooter>
                <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2" >
                  <Input
                    value={input}
                    onChange={handleInputChange}
                    className="flex-1"
                    placeholder="Type your message...">
                  </Input>
                  <Button type="submit" className="size-9" disabled={isLoading || input.trim() === ""} size={"icon"} >
                    {isLoading ? <Loader2 className="animate-spin size-4" /> : <Send className="size-4" />}
                  </Button>
                </form>
              </CardFooter>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
