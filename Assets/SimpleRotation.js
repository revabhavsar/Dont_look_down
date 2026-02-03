// @input float speed = 1.0 {"widget":"slider", "min":-10, "max":10, "step":0.1}
// @input string axis = "y" {"values":[{"label":"X", "value":"x"}, {"label":"Y", "value":"y"}, {"label":"Z", "value":"z"}]}

script.createEvent("UpdateEvent").bind(function() {
    var rotation = script.getTransform().getLocalRotation();
    var delta = script.speed * getDeltaTime();
    
    if (script.axis === "x") {
        script.getTransform().setLocalRotation(rotation.multiply(quat.angleAxis(delta, vec3.right())));
    } else if (script.axis === "y") {
        script.getTransform().setLocalRotation(rotation.multiply(quat.angleAxis(delta, vec3.up())));
    } else {
        script.getTransform().setLocalRotation(rotation.multiply(quat.angleAxis(delta, vec3.forward())));
    }
});