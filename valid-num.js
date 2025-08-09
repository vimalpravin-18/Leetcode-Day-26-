var isNumber = function(s) {
    s = s.trim();
    const regex = /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/;
    return regex.test(s);
};
