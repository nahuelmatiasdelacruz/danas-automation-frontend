import { useState } from "react";
import { 
  Search, 
  Filter, 
  MoreVertical, 
  Phone,
  Video,
  Paperclip,
  Smile,
  Send,
  Check,
  CheckCheck,
  MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Inbox() {
  const [selectedChat, setSelectedChat] = useState("1");
  const [messageInput, setMessageInput] = useState("");

  const conversations = [
    {
      id: "1",
      name: "María González",
      phone: "+52 999 123 4567",
      lastMessage: "Hola, me interesa saber más sobre sus productos",
      time: "10:30",
      unread: 2,
      status: "delivered",
      online: true
    },
    {
      id: "2", 
      name: "Carlos Ruiz",
      phone: "+52 999 765 4321",
      lastMessage: "¿Tienen disponibilidad para mañana?",
      time: "09:45",
      unread: 0,
      status: "read",
      online: false
    },
    {
      id: "3",
      name: "Ana López",
      phone: "+52 999 555 0123",
      lastMessage: "Gracias por la información",
      time: "Ayer",
      unread: 1,
      status: "sent",
      online: true
    }
  ];

  const messages = [
    {
      id: 1,
      sender: "contact",
      message: "Hola, buenos días",
      time: "10:15",
      status: "delivered"
    },
    {
      id: 2,
      sender: "contact", 
      message: "Me interesa saber más sobre sus productos y servicios",
      time: "10:16",
      status: "delivered"
    },
    {
      id: 3,
      sender: "agent",
      message: "¡Hola María! Muchas gracias por contactarnos",
      time: "10:18",
      status: "read"
    },
    {
      id: 4,
      sender: "agent",
      message: "Con gusto te ayudo con información sobre nuestros productos. ¿Hay algo específico que te interese?",
      time: "10:18",
      status: "read"
    },
    {
      id: 5,
      sender: "contact",
      message: "Sí, estoy buscando opciones para mi negocio",
      time: "10:30",
      status: "delivered"
    }
  ];

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      // Handle send message logic
      console.log("Sending message:", messageInput);
      setMessageInput("");
    }
  };

  return (
    <div className="flex h-full">
      {/* Conversations List */}
      <div className="border-r bg-card">
        <div className="p-4 border-b">
          <div className="flex items-center gap-2 mb-3">
            <h2 className="text-lg font-semibold">Conversaciones</h2>
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              {conversations.filter(c => c.unread > 0).length}
            </Badge>
          </div>
          
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Buscar conversaciones..." className="pl-9" />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <ScrollArea className="h-[calc(100vh-140px)]">
          <div className="p-2 space-y-1">
            {conversations.map((conversation) => (
              <Card 
                key={conversation.id}
                className={`cursor-pointer transition-colors hover:bg-accent ${
                  selectedChat === conversation.id ? 'bg-accent' : ''
                }`}
                onClick={() => setSelectedChat(conversation.id)}
              >
                <CardContent className="p-3">
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {conversation.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      {conversation.online && (
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success rounded-full border-2 border-background" />
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium truncate">{conversation.name}</h3>
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-muted-foreground">{conversation.time}</span>
                          {conversation.unread > 0 && (
                            <Badge className="bg-primary text-primary-foreground min-w-[20px] h-5 text-xs">
                              {conversation.unread}
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground truncate mt-1">
                        {conversation.lastMessage}
                      </p>
                      
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-muted-foreground">{conversation.phone}</span>
                        <div className="flex items-center">
                          {conversation.status === 'sent' && <Check className="w-3 h-3 text-muted-foreground" />}
                          {conversation.status === 'delivered' && <CheckCheck className="w-3 h-3 text-muted-foreground" />}
                          {conversation.status === 'read' && <CheckCheck className="w-3 h-3 text-primary" />}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b bg-card flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    MG
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-medium">María González</h3>
                  <p className="text-sm text-muted-foreground">
                    +52 999 123 4567 • En línea
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Phone className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Video className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4 bg-chat-bg">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender === 'agent' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.sender === 'agent'
                          ? 'bg-chat-message-sent text-chat-message-sent-foreground'
                          : 'bg-chat-message-received text-chat-message-received-foreground'
                      }`}
                    >
                      <p className="text-sm">{message.message}</p>
                      <div className="flex items-center justify-end gap-1 mt-1">
                        <span className="text-xs opacity-70">{message.time}</span>
                        {message.sender === 'agent' && (
                          <>
                            {message.status === 'sent' && <Check className="w-3 h-3 opacity-70" />}
                            {message.status === 'delivered' && <CheckCheck className="w-3 h-3 opacity-70" />}
                            {message.status === 'read' && <CheckCheck className="w-3 h-3 text-primary-light" />}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t bg-card">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Paperclip className="w-4 h-4" />
                </Button>
                
                <div className="flex-1 relative">
                  <Input
                    placeholder="Escribe tu mensaje..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="pr-10"
                  />
                  <Button variant="ghost" size="icon" className="absolute right-0 top-0">
                    <Smile className="w-4 h-4" />
                  </Button>
                </div>
                
                <Button onClick={handleSendMessage} className="bg-primary hover:bg-primary-hover">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-chat-bg">
            <div className="text-center">
              <MessageSquare className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground">Selecciona una conversación</h3>
              <p className="text-muted-foreground">
                Elige una conversación para comenzar a chatear
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}