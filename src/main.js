import   './assets/main.css'
import  {  createApp  }  from   'vue'
import   App   from   './App.vue'
//  импортируем   vue-router
import  { createMemoryHistory ,  createRouter  }  from   'vue-router'
// подключаем наши компоненты которые будут обображаться
import   Home   from   './components/Home.vue'
import   About   from   './components/About.vue'
import   Contact   from   './components/Contact.vue'
import   Inside   from   './components/Inside.vue'
// в данном объекте настраиваем маршруты,
// т.е. указываем по какому адресу будет отображаться какой-либо элемент
const   routes  = [
    {  path:   '/' ,  component :   Home  },
    {  path:   '/about' ,  component :   About  },
    {  path:   '/contact' ,  component :   Contact  },
    {  path:   '/contact/inside' ,  component :   Inside  },
]
const   router  =  createRouter ({
    history:   createMemoryHistory (),
    routes ,
})
// монтируем наще приложение и подключаем роутинг
const   app  =  createApp ( App )
app . use ( router )
app . mount ( '#app' )
