/*Задача: написать функцию sum(a, b), которая принимает два числа и возвращает их сумму.*/
function sum(a, b){
    console.log(a + b)
}
sum(3, 6)

/*Шаг 2. Функция для поиска большего числа
Задача: написать функцию max(a, b), которая возвращает большее из двух чисел.*/

function max(a,b) {
    if(a < b) {
        return b;
    }
    else if(b < a) {
        return a;
    }
    else if(a === b){
        return "Они равны";
    }
    else {
        return "error";
    }
}
console.log("Результат max-функции:", max(15, 10))

/*Функция вывода информации о задаче
Задача: написать функцию printTask(title, status), 
которая возвращает строку с названием задачи и её статусом.*/

function printTask(title, status){
    return `${title} - ${status}`;
}
console.log(printTask('Задача', 'Не завершено'))

/*Функция проверки выполнения задачи
Задача: написать функцию isTaskDone(status),
которая возвращает true, если статус равен "выполнена", и false в противном случае.*/

function isTaskDone(status){
    if(status === true) {
        return "Выполнено";
    } else if(status === false)
        return "Не выполнено";
    else{
        return "Ошибка"
    }
}
console.log(isTaskDone(true))