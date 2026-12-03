import {
    ArrowLeft,
    AtSign,
    Camera,
    HelpCircle,
    Menu,
    Minus,
    Plus,
    ShoppingBag,
    Star,
    Trash2,
    Users,
    X
} from 'lucide-react'

const icons = {
    ArrowLeft,
    AtSign,
    Camera,
    HelpCircle,
    Menu,
    Minus,
    Plus,
    ShoppingBag,
    Star,
    Trash2,
    Users,
    X
}

export default function Icon({ name, size = 20, ...props }) {
    const Component = icons[name] || HelpCircle
    return <Component size={size} {...props} />
}
