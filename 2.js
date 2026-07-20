class Person {
  #name;       
  #birthDate;   

  constructor(name, birthDate) {

    if (typeof name !== 'string' || name.trim() === '') {
      throw new Error('Имя должно быть непустой строкой.');
    }
    this.#name = name;

    const dateObj = new Date(birthDate);
    if (!isFinite(dateObj.getTime())) {
      throw new Error('Некорректная дата рождения.');
    }
    this.#birthDate = dateObj;
  }

  get name() {
    return this.#name;
  }

  set name(value) {
    if (typeof value !== 'string' || value.trim() === '') {
      throw new Error('Имя должно быть непустой строкой.');
    }
    this.#name = value;
  }

  get birthDate() {
    return new Date(this.#birthDate);
  }

  get age() {
    const today = new Date();
    const birthYear = this.#birthDate.getFullYear();
    const birthMonth = this.#birthDate.getMonth();
    const birthDay = this.#birthDate.getDate();

    let age = today.getFullYear() - birthYear;

    const hasHadBirthdayThisYear =
      today.getMonth() > birthMonth ||
      (today.getMonth() === birthMonth && today.getDate() >= birthDay);

    if (!hasHadBirthdayThisYear) {
      age--;
    }

    return age;
  }
}

try {

  const person1 = new Person('Анна', '1990-05-15'); 
  const person2 = new Person('Иван', '2005-12-10'); 

  console.log(`Имя: ${person1.name}, Возраст: ${person1.age}`);
  console.log(`Имя: ${person2.name}, Возраст: ${person2.age}`);

  const dateCopy = person1.birthDate;
  dateCopy.setFullYear(1900); 
  console.log('Оригинал даты после изменения копии:', person1.birthDate.toISOString(
  person1.name = 'Анна Сергеевна';
  console.log('Обновлённое имя:', person1.name);
} catch (error) {
  console.error('Ошибка при работе с классом Person:', error.message);
}
