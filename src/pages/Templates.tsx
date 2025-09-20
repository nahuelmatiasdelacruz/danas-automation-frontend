import { MessageCircle, Plus, CheckCircle, Clock, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Templates() {
  const templates = [
    {
      id: 1,
      name: "Bienvenida",
      category: "Marketing",
      status: "approved",
      language: "es",
      content: "¡Hola {{name}}! Bienvenido a nuestra empresa. Estamos aquí para ayudarte.",
      lastUpdated: "2024-01-15"
    },
    {
      id: 2,
      name: "Confirmación de Cita",
      category: "Utility",
      status: "pending",
      language: "es",
      content: "Hola {{name}}, tu cita está confirmada para el {{date}} a las {{time}}.",
      lastUpdated: "2024-01-14"
    },
    {
      id: 3,
      name: "Promoción Especial",
      category: "Marketing",
      status: "rejected",
      language: "es",
      content: "¡Oferta especial! {{discount}}% de descuento en todos nuestros productos.",
      lastUpdated: "2024-01-13"
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Templates</h1>
          <p className="text-muted-foreground">
            Gestiona tus plantillas de mensajes de WhatsApp Business
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary-hover">
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Template
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Templates</CardTitle>
            <MessageCircle className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Aprobados</CardTitle>
            <CheckCircle className="w-4 h-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
            <Clock className="w-4 h-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rechazados</CardTitle>
            <XCircle className="w-4 h-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Templates</CardTitle>
          <CardDescription>
            Plantillas de mensajes para WhatsApp Business API
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {templates.map((template) => (
              <div key={template.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-medium">{template.name}</h3>
                      <Badge variant="outline">{template.category}</Badge>
                      <Badge 
                        variant={
                          template.status === 'approved' ? 'default' :
                          template.status === 'pending' ? 'secondary' : 'destructive'
                        }
                        className={
                          template.status === 'approved' ? 'bg-success text-success-foreground' :
                          template.status === 'pending' ? 'bg-warning text-warning-foreground' : ''
                        }
                      >
                        {template.status === 'approved' ? 'Aprobado' :
                         template.status === 'pending' ? 'Pendiente' : 'Rechazado'}
                      </Badge>
                    </div>
                    
                    <div className="bg-muted p-3 rounded-md mb-3">
                      <p className="text-sm font-mono">{template.content}</p>
                    </div>
                    
                    <p className="text-sm text-muted-foreground">
                      Idioma: {template.language.toUpperCase()} • Actualizado: {new Date(template.lastUpdated).toLocaleDateString()}
                    </p>
                  </div>
                  
                  <div className="flex gap-2 ml-4">
                    <Button variant="outline" size="sm">
                      Editar
                    </Button>
                    <Button variant="outline" size="sm">
                      Preview
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}