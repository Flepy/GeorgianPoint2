export interface MenuItem {
  id: number;
  name: {
    en: string;
    ru: string;
    az: string;
  };
  description: {
    en: string;
    ru: string;
    az: string;
  };
  price: number;
  image: string;
  category: string;
}

export interface MenuCategory {
  id: string;
  name: {
    en: string;
    ru: string;
    az: string;
  };
  image: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: "salads",
    name: {
      en: "Salads",
      ru: "Салаты",
      az: "Salatlar"
    },
    image: "https://cdn.cafetap.az/storage/images/5MpoDVmLBrXlSX5sZ90mDrF3yFajJjgzXzrPkHdXlz0VeCKoPo.jpeg",
    items: [
      {
        id: 1,
        name: {
          en: "Chicken Caesar",
          ru: "Цезарь с курицей",
          az: "Toyuqlu Sezar"
        },
        description: {
          en: "Lettuce, iceberg, Caesar sauce, chicken, parmesan cheese",
          ru: "Салат, айсберг, соус цезарь, курица, сыр пармезан",
          az: "Kəhər, aysberq, sezar sousu, toyuq, parmezan pendiri"
        },
        price: 12,
        image: "https://cdn.cafetap.az/storage/images/5MpoDVmLBrXlSX5sZ90mDrF3yFajJjgzXzrPkHdXlz0VeCKoPo.jpeg",
        category: "salads"
      },
      {
        id: 2,
        name: {
          en: "Georgian Salad",
          ru: "Грузинский салат",
          az: "Gürcü salatı"
        },
        description: {
          en: "Cucumbers, tomatoes, herbs, walnut dressing",
          ru: "Огурцы, помидоры, зелень, ореховая заправка",
          az: "Xiyar, pomidor, göyərti, qoz sousu"
        },
        price: 9,
        image: "https://cdn.cafetap.az/storage/images/NeZt6au4guv98U3kHxSAcWGEUxLx1g0kwLaCKLSPhesXHN3PMM.jpeg",
        category: "salads"
      },
      {
        id: 3,
        name: {
          en: "Rucola Salad",
          ru: "Салат с рукколой",
          az: "Rokka salatı"
        },
        description: {
          en: "Rucola, salted radish, pine nuts, cherry tomatoes",
          ru: "Руккола, соленая редька, кедровые орехи, черри",
          az: "Rokka, duzlu turp, şam fındığı, çeri pomidor"
        },
        price: 9,
        image: "https://cdn.cafetap.az/storage/images/4bYiYBOFaY9cmqOj8PvbSOBbMVgBz5pK0b21fSB1r5c2a1l4Bf.jpeg",
        category: "salads"
      },
      {
        id: 4,
        name: {
          en: "Chicken Salad",
          ru: "Куриный салат",
          az: "Toyuq salatı"
        },
        description: {
          en: "Chicken fillet, bell pepper, cucumber, herbs",
          ru: "Куриное филе, болгарский перец, огурец, зелень",
          az: "Toyuq filesi, dolma bibər, xiyar, göyərti"
        },
        price: 10,
        image: "https://cdn.cafetap.az/storage/images/8klQriFq3s8LS5uGGq79UHUMYoKeaZMYZRuc2J8LP2J58cmFOe.jpeg",
        category: "salads"
      },
      {
        id: 5,
        name: {
          en: "Choban Salad",
          ru: "Чобан салат",
          az: "Çoban salatı"
        },
        description: {
          en: "Tomatoes, cucumbers, onions, herbs",
          ru: "Помидоры, огурцы, лук, зелень",
          az: "Pomidor, xiyar, soğan, göyərti"
        },
        price: 6,
        image: "https://cdn.cafetap.az/storage/images/pqm6HcFfL3ys1OgwoYiks3ZeyVBQyvqQ1EiDnJOXMWaLhEHBjg.jpeg",
        category: "salads"
      },
      {
        id: 6,
        name: {
          en: "Choban Salad with Cheese",
          ru: "Чобан салат с сыром",
          az: "Pendirli çoban salatı"
        },
        description: {
          en: "Traditional shepherd's salad with Georgian cheese",
          ru: "Традиционный пастуший салат с грузинским сыром",
          az: "Gürcü pendiri ilə ənənəvi çoban salatı"
        },
        price: 8,
        image: "https://cdn.cafetap.az/storage/images/Hc3UbEpNHZwCYgNT6aeNCSjU73kmcYFQr3qaMf1C36D8mX7j2z.jpeg",
        category: "salads"
      }
    ]
  },
  {
    id: "soups",
    name: {
      en: "Soups",
      ru: "Супы",
      az: "Şorbalar"
    },
    image: "https://cdn.cafetap.az/storage/images/S0Bz5jEeC7Px2EiDIRnm1TotgJlMXl9HindBnoyS4anhjVJUtu.jpeg",
    items: [
      {
        id: 7,
        name: {
          en: "Kharcho Soup",
          ru: "Суп харчо",
          az: "Xarço şorbası"
        },
        description: {
          en: "Rice, veal meat, tomatoes, Georgian spices",
          ru: "Рис, говядина, помидоры, грузинские специи",
          az: "Düyü, dana əti, pomidor, gürcü ədviyyatları"
        },
        price: 5,
        image: "https://cdn.cafetap.az/storage/images/S0Bz5jEeC7Px2EiDIRnm1TotgJlMXl9HindBnoyS4anhjVJUtu.jpeg",
        category: "soups"
      },
      {
        id: 8,
        name: {
          en: "Chigirtma",
          ru: "Чигиртма",
          az: "Çigirtma"
        },
        description: {
          en: "Chicken, eggs, flour, herbs in Georgian style",
          ru: "Курица, яйца, мука, зелень по-грузински",
          az: "Toyuq, yumurta, un, gürcü üslubunda göyərti"
        },
        price: 5,
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80",
        category: "soups"
      },
      {
        id: 9,
        name: {
          en: "Borsch",
          ru: "Борщ",
          az: "Borş"
        },
        description: {
          en: "Beetroot, cabbage, carrots, traditional recipe",
          ru: "Свекла, капуста, морковь, традиционный рецепт",
          az: "Çuğundur, kələm, yerkökü, ənənəvi resept"
        },
        price: 5,
        image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=400&q=80",
        category: "soups"
      }
    ]
  },
  {
    id: "hot-dishes",
    name: {
      en: "Hot Dishes",
      ru: "Горячие блюда",
      az: "İsti yeməklər"
    },
    image: "https://cdn.cafetap.az/storage/images/6Uh69zoyQ1I2bycuwPOdH3NO4jaWGJb4YKXdSOyGmg06DAn29D.jpeg",
    items: [
      {
        id: 10,
        name: {
          en: "Shkmeruli",
          ru: "Шкмерули",
          az: "Şkmeruli"
        },
        description: {
          en: "Chicken, cream, chicken broth, garlic",
          ru: "Курица, сливки, куриный бульон, чеснок",
          az: "Toyuq, qaymaq, toyuq bulyonu, sarımsaq"
        },
        price: 18,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?auto=format&fit=crop&w=400&q=80",
        category: "hot-dishes"
      },
      {
        id: 11,
        name: {
          en: "Village Chicken in Blackberry Sauce",
          ru: "Деревенская курица в ежевичном соусе",
          az: "Böyürtkən sousunda kənd toyuğu"
        },
        description: {
          en: "Chicken, blackberry, wine, Georgian herbs",
          ru: "Курица, ежевика, вино, грузинские травы",
          az: "Toyuq, böyürtkən, şərab, gürcü otları"
        },
        price: 20,
        image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=400&q=80",
        category: "hot-dishes"
      },
      {
        id: 12,
        name: {
          en: "Salmon with Asparagus",
          ru: "Лосось со спаржей",
          az: "Qızılbalıq və qulançar"
        },
        description: {
          en: "Salmon fillet, asparagus, lemon sauce",
          ru: "Филе лосося, спаржа, лимонный соус",
          az: "Qızılbalıq filesi, qulançar, limon sousu"
        },
        price: 24,
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=400&q=80",
        category: "hot-dishes"
      },
      {
        id: 13,
        name: {
          en: "Lamb Ribs",
          ru: "Бараньи ребрышки",
          az: "Qoyun qabırğaları"
        },
        description: {
          en: "Lamb ribs, chestnut sauce, herbs",
          ru: "Бараньи ребрышки, каштановый соус, травы",
          az: "Qoyun qabırğaları, şabalıd sousu, otlar"
        },
        price: 20,
        image: "https://cdn.cafetap.az/storage/images/6Uh69zoyQ1I2bycuwPOdH3NO4jaWGJb4YKXdSOyGmg06DAn29D.jpeg",
        category: "hot-dishes"
      },
      {
        id: 14,
        name: {
          en: "Ojakhuri",
          ru: "Оджахури",
          az: "Ocaxuri"
        },
        description: {
          en: "Chicken fillet, bell pepper, potatoes, Georgian style",
          ru: "Куриное филе, болгарский перец, картофель по-грузински",
          az: "Toyuq filesi, dolma bibər, kartof gürcü üslubunda"
        },
        price: 12,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?auto=format&fit=crop&w=400&q=80",
        category: "hot-dishes"
      },
      {
        id: 15,
        name: {
          en: "Tashmijabi",
          ru: "Ташмиджаби",
          az: "Taşmicabi"
        },
        description: {
          en: "Mashed potatoes with Georgian cheese",
          ru: "Картофельное пюре с грузинским сыром",
          az: "Gürcü pendiri ilə kartof püresi"
        },
        price: 12,
        image: "https://images.unsplash.com/photo-1512058454905-6b841e632b43?auto=format&fit=crop&w=400&q=80",
        category: "hot-dishes"
      }
    ]
  },
  {
    id: "khinkali",
    name: {
      en: "Khinkali",
      ru: "Хинкали",
      az: "Xinkali"
    },
    image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=800&q=80",
    items: [
      {
        id: 16,
        name: {
          en: "Khinkali Kalakuri",
          ru: "Хинкали калакури",
          az: "Xinkali kalakuri"
        },
        description: {
          en: "Dough, lamb, beef, Georgian spices",
          ru: "Тесто, баранина, говядина, грузинские специи",
          az: "Xəmir, qoyun əti, mal əti, gürcü ədviyyatları"
        },
        price: 2,
        image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=400&q=80",
        category: "khinkali"
      },
      {
        id: 17,
        name: {
          en: "Fried Khinkali with Sauce",
          ru: "Жареные хинкали с соусом",
          az: "Sousla qızardılmış xinkali"
        },
        description: {
          en: "Dough, lamb, veal, Georgian spices, special sauce",
          ru: "Тесто, баранина, телятина, грузинские специи, особый соус",
          az: "Xəmir, qoyun əti, dana əti, gürcü ədviyyatları, xüsusi sous"
        },
        price: 13,
        image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=400&q=80",
        category: "khinkali"
      }
    ]
  },
  {
    id: "khachapuri",
    name: {
      en: "Khachapuri",
      ru: "Хачапури",
      az: "Xaçapuri"
    },
    image: "https://images.unsplash.com/photo-1544378730-6b3af2f1b6de?auto=format&fit=crop&w=800&q=80",
    items: [
      {
        id: 18,
        name: {
          en: "Imeretian Khachapuri",
          ru: "Имеретинский хачапури",
          az: "İmeret xaçapurisi"
        },
        description: {
          en: "Dough, Imeretian cheese, traditional recipe",
          ru: "Тесто, имеретинский сыр, традиционный рецепт",
          az: "Xəmir, İmeret pendiri, ənənəvi resept"
        },
        price: 12,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80",
        category: "khachapuri"
      },
      {
        id: 19,
        name: {
          en: "Adjarian Khachapuri",
          ru: "Аджарский хачапури",
          az: "Acar xaçapurisi"
        },
        description: {
          en: "Dough, Imeretian cheese, suluguni, egg, butter",
          ru: "Тесто, имеретинский сыр, сулугуни, яйцо, масло",
          az: "Xəmir, İmeret pendiri, suluquni, yumurta, kərə yağı"
        },
        price: 15,
        image: "https://images.unsplash.com/photo-1544378730-6b3af2f1b6de?auto=format&fit=crop&w=400&q=80",
        category: "khachapuri"
      },
      {
        id: 20,
        name: {
          en: "Adjarian Khachapuri Titanic",
          ru: "Аджарский хачапури Титаник",
          az: "Acar xaçapurisi Titanik"
        },
        description: {
          en: "Large size Adjarian khachapuri for sharing",
          ru: "Большой аджарский хачапури для компании",
          az: "Böyük ölçülü Acar xaçapurisi bölüşmək üçün"
        },
        price: 30,
        image: "https://images.unsplash.com/photo-1544378730-6b3af2f1b6de?auto=format&fit=crop&w=400&q=80",
        category: "khachapuri"
      },
      {
        id: 21,
        name: {
          en: "Megrelian Khachapuri",
          ru: "Мегрельский хачапури",
          az: "Megrel xaçapurisi"
        },
        description: {
          en: "Imeretian khachapuri topped with cheese",
          ru: "Имеретинский хачапури с сыром сверху",
          az: "Üstü pendirli İmeret xaçapurisi"
        },
        price: 15,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80",
        category: "khachapuri"
      }
    ]
  },
  {
    id: "kebabs",
    name: {
      en: "Kebabs",
      ru: "Шашлыки",
      az: "Kabablar"
    },
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=80",
    items: [
      {
        id: 22,
        name: {
          en: "Georgian Lula Kebab",
          ru: "Грузинский люля-кебаб",
          az: "Gürcü lula kababı"
        },
        description: {
          en: "Traditional Georgian minced meat kebab",
          ru: "Традиционный грузинский кебаб из рубленого мяса",
          az: "Ənənəvi gürcü qıyma ət kababı"
        },
        price: 13,
        image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=400&q=80",
        category: "kebabs"
      },
      {
        id: 23,
        name: {
          en: "Lamb Lollipop",
          ru: "Бараньи отбивные",
          az: "Qoyun əti çubuqları"
        },
        description: {
          en: "Premium lamb chops grilled to perfection",
          ru: "Отборные бараньи отбивные, приготовленные на гриле",
          az: "Mükəmməl qızardılmış seçilmiş qoyun əti parçaları"
        },
        price: 12,
        image: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=400&q=80",
        category: "kebabs"
      },
      {
        id: 24,
        name: {
          en: "Chicken Kebab",
          ru: "Куриный шашлык",
          az: "Toyuq kababı"
        },
        description: {
          en: "Tender chicken pieces marinated and grilled",
          ru: "Нежные кусочки курицы маринованные и приготовленные на гриле",
          az: "Marinadlanmış və qızardılmış zərif toyuq parçaları"
        },
        price: 8,
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=400&q=80",
        category: "kebabs"
      },
      {
        id: 25,
        name: {
          en: "Mix Kebab",
          ru: "Смешанный шашлык",
          az: "Qarışıq kabab"
        },
        description: {
          en: "Assorted kebabs for sharing",
          ru: "Ассорти шашлыков для компании",
          az: "Bölüşmək üçün müxtəlif kabablar"
        },
        price: 55,
        image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=400&q=80",
        category: "kebabs"
      }
    ]
  },
  {
    id: "beverages",
    name: {
      en: "Refreshing Drinks",
      ru: "Освежающие напитки",
      az: "Təravətləndirici içkilər"
    },
    image: "https://cdn.cafetap.az/storage/images/QSQv8jhmxTkiQRsbwKFd8Hmfth6lpIWQzvRIxrtiX7BRzVNfGq.jpeg",
    items: [
      {
        id: 26,
        name: {
          en: "Cola Classic",
          ru: "Кола классик",
          az: "Kola klassik"
        },
        description: {
          en: "Classic cola 0.33L",
          ru: "Классическая кола 0.33л",
          az: "Klassik kola 0.33L"
        },
        price: 3,
        image: "https://cdn.cafetap.az/storage/images/NDdjycDyDgRb62358qujDulCnYI1P2yXFOkPxE8Z4rOOBT6gEK.jpeg",
        category: "beverages"
      },
      {
        id: 27,
        name: {
          en: "Orange Fresh",
          ru: "Свежевыжатый апельсин",
          az: "Təzə portağal"
        },
        description: {
          en: "Fresh squeezed orange juice",
          ru: "Свежевыжатый апельсиновый сок",
          az: "Təzə sıxılmış portağal suyu"
        },
        price: 8,
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=400&q=80",
        category: "beverages"
      },
      {
        id: 28,
        name: {
          en: "Watermelon Lemonade",
          ru: "Арбузный лимонад",
          az: "Qarpız limonadı"
        },
        description: {
          en: "Homemade watermelon lemonade",
          ru: "Домашний арбузный лимонад",
          az: "Ev qarpız limonadı"
        },
        price: 5,
        image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=400&q=80",
        category: "beverages"
      },
      {
        id: 29,
        name: {
          en: "Red Bull",
          ru: "Ред Булл",
          az: "Red Bull"
        },
        description: {
          en: "Energy drink 250ml",
          ru: "Энергетический напиток 250мл",
          az: "Enerji içkisi 250ml"
        },
        price: 6,
        image: "https://cdn.cafetap.az/storage/images/QSQv8jhmxTkiQRsbwKFd8Hmfth6lpIWQzvRIxrtiX7BRzVNfGq.jpeg",
        category: "beverages"
      }
    ]
  },
  {
    id: "cocktails",
    name: {
      en: "Cocktails",
      ru: "Коктейли",
      az: "Kokteyllər"
    },
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80",
    items: [
      {
        id: 30,
        name: {
          en: "Sex on the Beach",
          ru: "Секс на пляже",
          az: "Sex on the Beach"
        },
        description: {
          en: "Vodka, peach schnapps, cranberry juice, pineapple juice",
          ru: "Водка, персиковый шнапс, клюквенный сок, ананасовый сок",
          az: "Vodka, şaftalı şnapps, zoğal suyu, ananas suyu"
        },
        price: 13,
        image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=400&q=80",
        category: "cocktails"
      },
      {
        id: 31,
        name: {
          en: "Mojito",
          ru: "Мохито",
          az: "Mohito"
        },
        description: {
          en: "White rum, lime, mint, soda water",
          ru: "Белый ром, лайм, мята, содовая",
          az: "Ağ rom, laym, nanə, soda suyu"
        },
        price: 10,
        image: "https://images.unsplash.com/photo-1571767238831-6dbad6932019?auto=format&fit=crop&w=400&q=80",
        category: "cocktails"
      },
      {
        id: 32,
        name: {
          en: "Aperol Spritz",
          ru: "Апероль Шприц",
          az: "Aperol Spritz"
        },
        description: {
          en: "Aperol, prosecco, soda water, orange slice",
          ru: "Апероль, просекко, содовая, долька апельсина",
          az: "Aperol, prosecco, soda suyu, portağal dilimi"
        },
        price: 12,
        image: "https://images.unsplash.com/photo-1584824786584-0a9e03040e7e?auto=format&fit=crop&w=400&q=80",
        category: "cocktails"
      },
      {
        id: 33,
        name: {
          en: "Tequila Sunrise",
          ru: "Текила санрайз",
          az: "Tekila sunrise"
        },
        description: {
          en: "Tequila, orange juice, grenadine syrup",
          ru: "Текила, апельсиновый сок, гренадин",
          az: "Tekila, portağal suyu, qrenadin siropu"
        },
        price: 10,
        image: "https://images.unsplash.com/photo-1577496115011-6e49ba5b6b5c?auto=format&fit=crop&w=400&q=80",
        category: "cocktails"
      }
    ]
  },
  {
    id: "coffee",
    name: {
      en: "Hot Drinks",
      ru: "Горячие напитки",
      az: "İsti içkilər"
    },
    image: "https://cdn.cafetap.az/storage/images/kyVSwu3SQsShHmICK50nNGtXVYTyyq3ZQEPbsUixbxY7yIZUcc.jpeg",
    items: [
      {
        id: 34,
        name: {
          en: "Espresso",
          ru: "Эспрессо",
          az: "Espresso"
        },
        description: {
          en: "Strong Italian coffee",
          ru: "Крепкий итальянский кофе",
          az: "Güclü İtalyan qəhvəsi"
        },
        price: 3,
        image: "https://cdn.cafetap.az/storage/images/hg3QKJDJdYiqH7ocGgeSNVjOYaluF81cH36cbCo2mGKEWQ5M38.jpeg",
        category: "coffee"
      },
      {
        id: 35,
        name: {
          en: "Double Espresso",
          ru: "Двойной эспрессо",
          az: "İkiqat espresso"
        },
        description: {
          en: "Double shot of espresso",
          ru: "Двойная порция эспрессо",
          az: "İkiqat espresso"
        },
        price: 4,
        image: "https://cdn.cafetap.az/storage/images/kyVSwu3SQsShHmICK50nNGtXVYTyyq3ZQEPbsUixbxY7yIZUcc.jpeg",
        category: "coffee"
      },
      {
        id: 36,
        name: {
          en: "Americano",
          ru: "Американо",
          az: "Amerikano"
        },
        description: {
          en: "Espresso with hot water",
          ru: "Эспрессо с горячей водой",
          az: "İsti su ilə espresso"
        },
        price: 5,
        image: "https://cdn.cafetap.az/storage/images/8BM2jeKrqLD7E3aR9O54pbWILX1gINuOpudTndJyovKptAG8qa.jpeg",
        category: "coffee"
      },
      {
        id: 37,
        name: {
          en: "Cappuccino",
          ru: "Капучино",
          az: "Kapuçino"
        },
        description: {
          en: "Espresso with steamed milk and foam",
          ru: "Эспрессо с подогретым молоком и пенкой",
          az: "Buxarlanmış süd və köpüklü espresso"
        },
        price: 6,
        image: "https://cdn.cafetap.az/storage/images/wR86VRR6ANxmqAxfbYVKf7a4mXyk287kCXOuTsq4Fsxsfmt1IL.jpeg",
        category: "coffee"
      },
      {
        id: 38,
        name: {
          en: "Latte",
          ru: "Латте",
          az: "Latte"
        },
        description: {
          en: "Espresso with steamed milk",
          ru: "Эспрессо с подогретым молоком",
          az: "Buxarlanmış süd ilə espresso"
        },
        price: 6,
        image: "https://cdn.cafetap.az/storage/images/LcA8S1c5wOWWMDyktJgAFcgmXGGW5dRKiWSlAgZtPJKbPO7uMu.jpeg",
        category: "coffee"
      },
      {
        id: 39,
        name: {
          en: "Irish Coffee",
          ru: "Ирландский кофе",
          az: "İrland qəhvəsi"
        },
        description: {
          en: "Coffee with Irish whiskey and whipped cream",
          ru: "Кофе с ирландским виски и взбитыми сливками",
          az: "İrland viskisi və çırpılmış qaymaqla qəhvə"
        },
        price: 13,
        image: "https://cdn.cafetap.az/storage/images/9CYcNczxNMl2jJMcU15spKwKK1VO3zc4o7fkrWMc2bBDjZqjyV.jpeg",
        category: "coffee"
      }
    ]
  }
];

// Legacy export for backwards compatibility
export const menuData = menuCategories.map(category => ({
  id: category.id,
  image: category.image,
  items: category.items.map(item => ({
    name: item.name.en,
    description: item.description.en,
    price: `${item.price} AZN`
  }))
}));