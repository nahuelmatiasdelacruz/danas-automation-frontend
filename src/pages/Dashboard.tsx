import { 
  MessageSquare, 
  Users, 
  Clock, 
  TrendingUp,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const metrics = [
    {
      title: "Mensajes hoy",
      value: "1,247",
      change: "+12.5%",
      trend: "up",
      icon: MessageSquare,
      color: "text-primary"
    },
    {
      title: "Conversaciones activas",
      value: "89",
      change: "+5.2%",
      trend: "up",
      icon: Users,
      color: "text-success"
    },
    {
      title: "Tiempo promedio respuesta",
      value: "2.4 min",
      change: "-8.1%",
      trend: "down",
      icon: Clock,
      color: "text-warning"
    },
    {
      title: "Tasa de conversión",
      value: "18.3%",
      change: "+3.2%",
      trend: "up",
      icon: TrendingUp,
      color: "text-success"
    }
  ];

  const systemStatus = [
    {
      service: "WhatsApp Business API",
      status: "connected",
      lastUpdate: "Hace 2 min"
    },
    {
      service: "WebSocket Connection",
      status: "connected",
      lastUpdate: "Activo"
    },
    {
      service: "Message Queue",
      status: "healthy",
      lastUpdate: "Normal"
    },
    {
      service: "Notifications",
      status: "connected",
      lastUpdate: "Operativo"
    }
  ];

  const recentActivity = [
    {
      type: "message",
      content: "Nuevo mensaje de +52 999 123 4567",
      time: "Hace 2 min",
      status: "unread"
    },
    {
      type: "campaign",
      content: "Campaña 'Promoción Verano' completada",
      time: "Hace 15 min",
      status: "success"
    },
    {
      type: "template",
      content: "Template 'Bienvenida' aprobado por WhatsApp",
      time: "Hace 1 hora",
      status: "approved"
    },
    {
      type: "user",
      content: "Agente María López se conectó",
      time: "Hace 2 horas",
      status: "online"
    }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Resumen de actividad y métricas en tiempo real
        </p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {metric.title}
              </CardTitle>
              <metric.icon className={`w-4 h-4 ${metric.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <span className={metric.trend === 'up' ? 'text-success' : 'text-destructive'}>
                  {metric.change}
                </span>
                <span className="ml-1">vs. ayer</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Status */}
        <Card>
          <CardHeader>
            <CardTitle>Estado del Sistema</CardTitle>
            <CardDescription>
              Monitoreo en tiempo real de servicios
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {systemStatus.map((service, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {service.status === 'connected' || service.status === 'healthy' ? (
                    <CheckCircle className="w-5 h-5 text-success" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-destructive" />
                  )}
                  <div>
                    <p className="font-medium">{service.service}</p>
                    <p className="text-sm text-muted-foreground">{service.lastUpdate}</p>
                  </div>
                </div>
                <Badge 
                  variant={service.status === 'connected' || service.status === 'healthy' ? 'default' : 'destructive'}
                  className="bg-success text-success-foreground"
                >
                  {service.status === 'connected' ? 'Conectado' : 
                   service.status === 'healthy' ? 'Saludable' : 'Error'}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Actividad Reciente</CardTitle>
            <CardDescription>
              Últimos eventos y notificaciones
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{activity.content}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
                <Badge variant="outline" className="text-xs">
                  {activity.status === 'unread' ? 'Nuevo' :
                   activity.status === 'success' ? 'Completado' :
                   activity.status === 'approved' ? 'Aprobado' : 'Online'}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}