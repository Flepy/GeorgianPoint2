export interface MenuItem {
  name: string;
  description: string;
  price: string;
}

export interface MenuCategory {
  id: string;
  image: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    id: "mainDishes",
    image: "https://pixabay.com/get/g892bb9d880422b8dfcd12d99eb73f408d577a6bef481973cc740cd32ebabd0c77148e20797fd212759f8bd37c1508358763b80342d7691b3452135480c305c55_1280.jpg",
    items: [
      {
        name: "Khachapuri Adjarian",
        description: "Traditional boat-shaped bread filled with cheese and topped with egg",
        price: "12 AZN"
      },
      {
        name: "Khinkali (5 pieces)",
        description: "Georgian dumplings filled with spiced meat and herbs",
        price: "15 AZN"
      },
      {
        name: "Mtsvadi",
        description: "Georgian grilled pork skewers marinated in wine and spices",
        price: "18 AZN"
      },
      {
        name: "Lobio",
        description: "Traditional bean stew with Georgian herbs and spices",
        price: "10 AZN"
      }
    ]
  },
  {
    id: "soupsStarters",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
    items: [
      {
        name: "Kharcho Soup",
        description: "Spicy Georgian beef soup with rice and herbs",
        price: "8 AZN"
      },
      {
        name: "Chikhirtma",
        description: "Traditional Georgian chicken soup with egg and herbs",
        price: "7 AZN"
      },
      {
        name: "Pkhali (3 varieties)",
        description: "Vegetable pâtés with walnut and herbs",
        price: "9 AZN"
      },
      {
        name: "Adjika",
        description: "Spicy Georgian herb and pepper sauce",
        price: "4 AZN"
      }
    ]
  },
  {
    id: "grilledSpecialties",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
    items: [
      {
        name: "Chakapuli",
        description: "Lamb stewed with herbs and green plum sauce",
        price: "20 AZN"
      },
      {
        name: "Ojakhuri",
        description: "Georgian fried potatoes with beef and herbs",
        price: "16 AZN"
      },
      {
        name: "Grilled Trout",
        description: "Fresh trout grilled with Georgian herbs and lemon",
        price: "22 AZN"
      },
      {
        name: "Kupati",
        description: "Georgian sausage with spices and herbs",
        price: "14 AZN"
      }
    ]
  },
  {
    id: "saladsSides",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
    items: [
      {
        name: "Georgian Tomato Salad",
        description: "Fresh tomatoes with onions, herbs, and walnut oil",
        price: "6 AZN"
      },
      {
        name: "Ispanakhi",
        description: "Spinach with walnut and garlic sauce",
        price: "7 AZN"
      },
      {
        name: "Badrijani",
        description: "Eggplant rolls filled with walnut paste",
        price: "8 AZN"
      },
      {
        name: "Georgian Pickles",
        description: "Assorted pickled vegetables",
        price: "5 AZN"
      }
    ]
  },
  {
    id: "beverages",
    image: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
    items: [
      {
        name: "Saperavi Wine",
        description: "Traditional Georgian red wine",
        price: "25 AZN"
      },
      {
        name: "Rkatsiteli Wine",
        description: "Georgian white wine",
        price: "22 AZN"
      },
      {
        name: "Chacha",
        description: "Georgian grape brandy",
        price: "8 AZN"
      },
      {
        name: "Tarragon Lemonade",
        description: "Traditional Georgian soft drink",
        price: "4 AZN"
      }
    ]
  },
  {
    id: "desserts",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
    items: [
      {
        name: "Churchkhela",
        description: "Traditional Georgian candy made with nuts and grape juice",
        price: "6 AZN"
      },
      {
        name: "Gozinaki",
        description: "Georgian honey and walnut confection",
        price: "5 AZN"
      },
      {
        name: "Pelamushi",
        description: "Georgian grape pudding",
        price: "4 AZN"
      },
      {
        name: "Tklapi",
        description: "Fruit leather made from plums",
        price: "3 AZN"
      }
    ]
  }
];
