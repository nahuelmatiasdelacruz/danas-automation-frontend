import { Send, Plus, Play, Pause, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Campaigns() {
  const campaigns = [
    {
      id: 1,
      name: "Promoción Verano 2024",
      status: "active",
      sent: 1247,
      delivered: 1198,
      read: 856,
      responses: 124,
      createdAt: "2024-01-15"
    },
    {
      id: 2,
      name: "Bienvenida Nuevos Clientes",
      status: "draft",
      sent: 0,
      delivered: 0,
      read: 0,
      responses: 0,
      createdAt: "2024-01-14"
    },
    {
      id: 3,
      name: "Recordatorio Cita",
      status: "completed",
      sent: 89,
      delivered: 87,
      read: 72,
      responses: 15,
      createdAt: "2024-01-12"
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Campañas</h1>
          <p className="text-muted-foreground">
            Gestiona y monitorea tus campañas de marketing
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary-hover">
          <Plus className="w-4 h-4 mr-2" />
          Nueva Campaña
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Campañas Activas</CardTitle>
            <Send className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">En ejecución</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mensajes Enviados</CardTitle>
            <BarChart3 className="w-4 h-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,336</div>
            <p className="text-xs text-muted-foreground">Este mes</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasa de Respuesta</CardTitle>
            <BarChart3 className="w-4 h-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">10.4%</div>
            <p className="text-xs text-muted-foreground">Promedio</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Campañas</CardTitle>
          <CardDescription>
            Todas tus campañas de marketing por WhatsApp
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {campaigns.map((campaign) => (
              <div key={campaign.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <Send className="w-8 h-8 text-primary" />
                  <div>
                    <h3 className="font-medium">{campaign.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      Creada el {new Date(campaign.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-sm font-medium">{campaign.sent}</p>
                    <p className="text-xs text-muted-foreground">Enviados</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium">{campaign.delivered}</p>
                    <p className="text-xs text-muted-foreground">Entregados</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium">{campaign.read}</p>
                    <p className="text-xs text-muted-foreground">Leídos</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium">{campaign.responses}</p>
                    <p className="text-xs text-muted-foreground">Respuestas</p>
                  </div>
                  
                  <Badge 
                    variant={
                      campaign.status === 'active' ? 'default' :
                      campaign.status === 'completed' ? 'secondary' : 'outline'
                    }
                    className={
                      campaign.status === 'active' ? 'bg-success text-success-foreground' : ''
                    }
                  >
                    {campaign.status === 'active' ? 'Activa' :
                     campaign.status === 'completed' ? 'Completada' : 'Borrador'}
                  </Badge>
                  
                  <div className="flex gap-2">
                    {campaign.status === 'active' && (
                      <Button variant="outline" size="icon">
                        <Pause className="w-4 h-4" />
                      </Button>
                    )}
                    {campaign.status === 'draft' && (
                      <Button variant="outline" size="icon">
                        <Play className="w-4 h-4" />
                      </Button>
                    )}
                    <Button variant="outline" size="icon">
                      <BarChart3 className="w-4 h-4" />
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