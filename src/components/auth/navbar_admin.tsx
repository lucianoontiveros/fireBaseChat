import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  TvMinimal,
  User,
} from "lucide-react";
import { NavLink } from "react-router";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import { useAuthAction } from "@/hook/use.auth.action";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

const navigation = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "Tasks",
    href: "/admin/tasks",
    icon: ClipboardList,
  },
  {
    name: "Messages",
    href: "/admin/chat",
    icon: MessageCircle,
  },
  {
    name: "Profile",
    href: "/admin/profile",
    icon: User,
  },
];

const Navbar_admin = () => {
  const { logout } = useAuthAction();
  const [open, setOpen] = useState<boolean>(false);
  return (
    <header className="w-full border-b shadow-md">
      <div className="flex h-16 items-center  justify-between px-4">
        <TvMinimal />
        {/* ========================= */}
        {/* DESKTOP NAVIGATION */}
        {/* ========================= */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            {navigation.map((item) => (
              <NavigationMenuItem key={item.name}>
                <NavLink
                  to={item.href}
                  end
                  className={({ isActive }) =>
                    cn(
                      navigationMenuTriggerStyle(),
                      isActive ? "text-blue-800 font-semibold" : "text-gray-700"
                    )
                  }
                >
                  <item.icon />
                  <span className="mx-2">{item.name}</span>
                </NavLink>
              </NavigationMenuItem>
            ))}
            <Button
              className="ml-auto"
              onClick={() => logout()}
            >
              <LogOut className="w-5 h-5" />
              Logout
            </Button>
          </NavigationMenuList>
        </NavigationMenu>{" "}
        {/* ========================= */}
        {/* MOBILE NAVIGATION */}
        {/* ========================= */}
        <Sheet
          open={open}
          onOpenChange={setOpen}
        >
          <SheetTrigger
            className="md:hidden"
            aria-label="open navigation menu"
          >
            <Menu />
          </SheetTrigger>

          <SheetContent side="right">
            <nav className="mt-8 flex flex-col gap-2">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  end
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 rounded-md px-4 py-3",
                      "hover:bg-muted",
                      isActive &&
                        "bg-accent text-accent-foreground font-semibold"
                    )
                  }
                >
                  <item.icon />
                  <span>{item.name}</span>
                </NavLink>
              ))}
              <div className="mx-2">
                <Button
                  className="w-full"
                  onClick={() => logout()}
                >
                  <LogOut className="w-5 h-5" />
                  Logout
                </Button>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Navbar_admin;
