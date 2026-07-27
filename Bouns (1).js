var getMissingNumber = function(numbers, target) {
    let value = 1;
    let index = 0;

    while (target > 0) {
        if (index < numbers.length && numbers[index] === value) {
            index++;
        } else {
            target--;
            if (target === 0) {
                return value;
            }
        }
        value++;
    }
};
