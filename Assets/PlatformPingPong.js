// @input float distance = 100.0
// @input float speed = 1.0
// @input string axis = "x" {"values":[{"label":"X", "value":"x"}, {"label":"Y", "value":"y"}, {"label":"Z", "value":"z"}]}

var startPos;

script.createEvent("OnStartEvent").bind(function() {
    startPos = script.getTransform().getLocalPosition();
});

script.createEvent("UpdateEvent").bind(function() {
    var t = Math.sin(getTime() * script.speed) * script.distance;
    var currentPos = startPos.add(new vec3(0, 0, 0));

    if (script.axis === "x") currentPos.x += t;
    else if (script.axis === "y") currentPos.y += t;
    else currentPos.z += t;

    script.getTransform().setLocalPosition(currentPos);
});