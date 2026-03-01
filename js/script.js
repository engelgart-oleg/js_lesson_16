// Создаем родительский класс
class First {
  hello() {
    console.log("Привет я метод родителя!");
  }
}

// Создаем дочерний класс, который наследует от First
class Second extends First {
  hello() {
    // Вызываем метод hello из родителя (First)
    super.hello(); 
    // Печатаем собственное сообщение
    console.log("А я наследуемый метод!");
  }
}

const instance = new Second();
instance.hello();