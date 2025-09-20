import { Users, Plus, Upload, Download, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

export default function Contacts() {
  const contacts = [
    {
      id: 1,
      name: "María González",
      phone: "+52 999 123 4567",
      email: "maria@email.com",
      tags: ["Cliente", "Premium"],
      lastContact: "2024-01-15",
      status: "active"
    },
    {
      id: 2,
      name: "Carlos Ruiz",
      phone: "+52 999 765 4321", 
      email: "carlos@email.com",
      tags: ["Prospecto"],
      lastContact: "2024-01-14",
      status: "inactive"
    },
    {
      id: 3,
      name: "Ana López",
      phone: "+52 999 555 0123",
      email: "ana@email.com", 
      tags: ["Cliente", "VIP"],
      lastContact: "2024-01-13",
      status: "active"
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Contactos</h1>
          <p className="text-muted-foreground">
            Gestiona tu base de datos de contactos
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            Importar
          </Button>
          <Button className="bg-primary hover:bg-primary-hover">
            <Plus className="w-4 h-4 mr-2" />
            Nuevo Contacto
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Contactos</CardTitle>
            <Users className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,847</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Activos</CardTitle>
            <Users className="w-4 h-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,103</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nuevos (7 días)</CardTitle>
            <Users className="w-4 h-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">127</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tags Activos</CardTitle>
            <Tag className="w-4 h-4 text-accent-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Lista de Contactos</CardTitle>
              <CardDescription>
                Gestiona y organiza todos tus contactos
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Input placeholder="Buscar contactos..." className="w-64" />
              <Button variant="outline" size="icon">
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {contacts.map((contact) => (
              <div key={contact.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {contact.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-medium">{contact.name}</h3>
                    <p className="text-sm text-muted-foreground">{contact.phone}</p>
                    <p className="text-sm text-muted-foreground">{contact.email}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex gap-1">
                    {contact.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="text-center">
                    <p className="text-sm font-medium">
                      {new Date(contact.lastContact).toLocaleDateString()}
                    </p>
                    <p className="text-xs text-muted-foreground">Último contacto</p>
                  </div>
                  
                  <Badge 
                    variant={contact.status === 'active' ? 'default' : 'secondary'}
                    className={contact.status === 'active' ? 'bg-success text-success-foreground' : ''}
                  >
                    {contact.status === 'active' ? 'Activo' : 'Inactivo'}
                  </Badge>
                  
                  <Button variant="outline" size="sm">
                    Ver Perfil
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}