// @input float jumpForce = 500.0

script.createEvent("OnTriggerEnterEvent").bind(function(eventData) {
    var otherObj = eventData.getCollider().getSceneObject();
    
    // Check if the object that touched the platform has a physics body
    var physicsBody = otherObj.getComponent("Physics.BodyComponent");
    
    if (physicsBody) {
        // Reset downward velocity so the bounce is consistent
        var currentVel = physicsBody.getVelocity();
        physicsBody.setVelocity(new vec3(currentVel.x, 0, currentVel.z));
        
        // Apply the upward bounce force
        physicsBody.applyImpulse(new vec3(0, script.jumpForce, 0));
    }
});