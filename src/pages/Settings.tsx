import { Smartphone, Bell, Shield, Database } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

export default function Settings() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Configuración</h1>
        <p className="text-muted-foreground">
          Gestiona la configuración de tu plataforma WhatsApp CRM
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* WhatsApp Business Setup */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-primary" />
              <CardTitle>WhatsApp Business API</CardTitle>
            </div>
            <CardDescription>
              Configuración de conexión con WhatsApp Business
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Estado de Conexión</p>
                <p className="text-sm text-muted-foreground">API conectada correctamente</p>
              </div>
              <Badge className="bg-success text-success-foreground">
                Conectado
              </Badge>
            </div>
            
            <div className="space-y-2">
              <Label>Phone Number ID</Label>
              <Input value="123456789012345" disabled />
            </div>
            
            <div className="space-y-2">
              <Label>Business Account ID</Label>
              <Input value="987654321098765" disabled />
            </div>
            
            <Button variant="outline" className="w-full">
              Probar Conexión
            </Button>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              <CardTitle>Notificaciones</CardTitle>
            </div>
            <CardDescription>
              Configurar alertas y notificaciones del sistema
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Mensajes nuevos</p>
                <p className="text-sm text-muted-foreground">Notificar mensajes entrantes</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Campañas completadas</p>
                <p className="text-sm text-muted-foreground">Alertas de finalización</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Errores del sistema</p>
                <p className="text-sm text-muted-foreground">Notificaciones de errores</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Sonidos</p>
                <p className="text-sm text-muted-foreground">Reproducir sonidos de alerta</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              <CardTitle>Seguridad</CardTitle>
            </div>
            <CardDescription>
              Configuración de seguridad y permisos
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Autenticación de dos factores</p>
                <p className="text-sm text-muted-foreground">Mayor seguridad para tu cuenta</p>
              </div>
              <Badge variant="outline">No configurado</Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Sesiones automáticas</p>
                <p className="text-sm text-muted-foreground">Cerrar sesión después de inactividad</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="space-y-2">
              <Label>Tiempo de sesión (minutos)</Label>
              <Input type="number" defaultValue="60" />
            </div>
            
            <Button variant="outline" className="w-full">
              Configurar 2FA
            </Button>
          </CardContent>
        </Card>

        {/* System */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              <CardTitle>Sistema</CardTitle>
            </div>
            <CardDescription>
              Configuración general del sistema
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Nombre de la empresa</Label>
              <Input defaultValue="Mi Empresa S.A." />
            </div>
            
            <div className="space-y-2">
              <Label>Zona horaria</Label>
              <Input defaultValue="America/Mexico_City" disabled />
            </div>
            
            <div className="space-y-2">
              <Label>Idioma</Label>
              <Input defaultValue="Español (México)" disabled />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Backup automático</p>
                <p className="text-sm text-muted-foreground">Respaldo diario de datos</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <Button className="w-full bg-primary hover:bg-primary-hover">
              Guardar Cambios
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}