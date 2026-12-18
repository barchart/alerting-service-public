(() => {
  // node_modules/@barchart/common-js/lang/is.js
  function number(candidate) {
    return typeof candidate === "number" && !isNaN(candidate);
  }
  function string(candidate) {
    return typeof candidate === "string";
  }
  function date(candidate) {
    return candidate instanceof Date;
  }
  function regexp(candidate) {
    return candidate instanceof RegExp;
  }
  function fn(candidate) {
    return typeof candidate === "function";
  }
  function array(candidate) {
    return Array.isArray(candidate);
  }
  function boolean(candidate) {
    return typeof candidate === "boolean";
  }

  // node_modules/@barchart/common-js/lang/assert.js
  var nativeTypes = [String, Number, Function, Boolean, Date, Array, Object, RegExp];
  function checkArgumentType(variable, variableName, type, typeDescription, index) {
    if (type === String) {
      if (!string(variable)) {
        throwInvalidTypeError(variableName, "string", index);
      }
    } else if (type === Number) {
      if (!number(variable)) {
        throwInvalidTypeError(variableName, "number", index);
      }
    } else if (type === Function) {
      if (!fn(variable)) {
        throwInvalidTypeError(variableName, "function", index);
      }
    } else if (type === Boolean) {
      if (!boolean(variable)) {
        throwInvalidTypeError(variableName, "boolean", index);
      }
    } else if (type === Date) {
      if (!date(variable)) {
        throwInvalidTypeError(variableName, "date", index);
      }
    } else if (type === RegExp) {
      if (!regexp(variable)) {
        throwInvalidTypeError(variableName, "RegExp", index);
      }
    } else if (type === Array) {
      if (!array(variable)) {
        throwInvalidTypeError(variableName, "array", index);
      }
    } else if (!(variable instanceof (type || Object))) {
      throwInvalidTypeError(variableName, typeDescription, index);
    }
  }
  function throwInvalidTypeError(variableName, typeDescription, index) {
    let message;
    if (typeof index === "number") {
      message = `The argument [ ${variableName || "unspecified"} ], at index [ ${index.toString()} ] must be a [ ${typeDescription || "unknown"} ]`;
    } else {
      message = `The argument [ ${variableName || "unspecified"} ] must be a [ ${typeDescription || "Object"} ]`;
    }
    throw new Error(message);
  }
  function throwCustomValidationError(variableName, predicateDescription) {
    throw new Error(`The argument [ ${variableName || "unspecified"} ] failed a validation check [ ${predicateDescription || "No description available"} ]`);
  }
  function argumentIsRequired(variable, variableName, type, typeDescription) {
    checkArgumentType(variable, variableName, type, typeDescription);
  }
  function argumentIsOptional(variable, variableName, type, typeDescription, predicate, predicateDescription) {
    if (variable === null || variable === void 0) {
      return;
    }
    checkArgumentType(variable, variableName, type, typeDescription);
    if (fn(predicate) && !predicate(variable)) {
      throwCustomValidationError(variableName, predicateDescription);
    }
  }
  function argumentIsArray(variable, variableName, itemConstraint, itemConstraintDescription) {
    argumentIsRequired(variable, variableName, Array);
    if (itemConstraint) {
      let itemValidator;
      if (nativeTypes.includes(itemConstraint)) {
        itemValidator = (value, index) => checkArgumentType(value, variableName, itemConstraint, itemConstraintDescription, index);
      } else {
        itemValidator = (value, index) => {
          if (itemConstraint.prototype !== void 0 && value instanceof itemConstraint) {
            return;
          }
          itemConstraint(value, `${variableName}[${index}]`);
        };
      }
      variable.forEach((v, i) => {
        itemValidator(v, i);
      });
    }
  }

  // lib/security/JwtPayload.js
  var JwtPayload = class {
    #userId;
    #alertSystem;
    constructor(userId, alertSystem) {
      argumentIsRequired(userId, "userId", String);
      argumentIsRequired(alertSystem, "alertSystem", String);
      this.#userId = userId;
      this.#alertSystem = alertSystem;
    }
    /**
     * The unique identifier of the authenticated user. This value must match
     * the {@link Schema.Alert#user_id} of any alert you attempt to create, edit, or delete.
     *
     * @public
     * @returns {String}
     */
    get userId() {
      return this.#userId;
    }
    /**
     * The authenticated user's domain. In the demo environment, use your company name. This value must
     * match the {@link Schema.Alert#alert_system} of any alert you attempt to create, edit, or delete.
     *
     * @public
     * @returns {String}
     */
    get alertSystem() {
      return this.#alertSystem;
    }
    /**
     * Returns the simple object representation, used for signing a token.
     *
     * @public
     * @returns {String}
     */
    forSigning() {
      const serialized = {};
      serialized.user_id = this.userId;
      serialized.userId = this.userId;
      serialized.alert_system = this.alertSystem;
      serialized.contextId = this.alertSystem;
      return serialized;
    }
    toString() {
      return "[JwtPayload]";
    }
  };

  // test/specs/security/JwtPayloadSpec.js
  describe("When constructing a JwtPayload", () => {
    "use strict";
    const userId = "me";
    const alertSystem = "mystery";
    let payload;
    beforeEach(() => {
      payload = new JwtPayload(userId, alertSystem);
    });
    it('the "userId" property should equal the value passed to the constructor', () => {
      expect(payload.userId).toEqual(userId);
    });
    it('the "alertSystem" property should equal the value passed to the constructor', () => {
      expect(payload.alertSystem).toEqual(alertSystem);
    });
    describe("and serialized the instance for signing purposes", () => {
      let serialized;
      beforeEach(() => {
        serialized = payload.forSigning();
      });
      it("the result should be an object", () => {
        expect(typeof serialized).toEqual("object");
      });
      it('the result should have a "user_id" property', () => {
        expect(serialized.hasOwnProperty("user_id")).toEqual(true);
      });
      it('the result should have a "alert_system" property', () => {
        expect(serialized.hasOwnProperty("alert_system")).toEqual(true);
      });
      it(`the result's "user_id" property should have the same value as the "userId" property`, () => {
        expect(serialized.user_id).toEqual(payload.userId);
      });
      it(`the result's "alert_system" property should have the same value as the "alertSystem" property`, () => {
        expect(serialized.alert_system).toEqual(payload.alertSystem);
      });
    });
  });

  // lib/data/validators/condition.js
  var condition_default = {
    forCreate: (condition, description) => {
      const d = getDescription(description);
      argumentIsRequired(condition.property, `${d}.property`, Object);
      argumentIsRequired(condition.property.property_id, `${d}.property.property_id`, Number);
      argumentIsRequired(condition.property.target, `${d}.property.target`, Object);
      argumentIsRequired(condition.property.target.identifier, `${d}.property.target.identifier`, String);
      argumentIsOptional(condition.property.target.display, `${d}.property.target.display`, String);
      argumentIsOptional(condition.property.target.kind, `${d}.property.target.kind`, String);
      argumentIsRequired(condition.operator, `${d}.operator`, Object);
      argumentIsRequired(condition.operator.operator_id, `${d}.operator.operator_id`, Number);
      if (Array.isArray(condition.operator.operand)) {
        argumentIsArray(condition.operator.operand, `${d}.operator.operand`, String);
      } else {
        argumentIsOptional(condition.operator.operand, `${d}.operator.operand`, String);
      }
      if (condition.operator.modifiers) {
        argumentIsArray(condition.operator.modifiers, `${d}.operator.modifiers`, validateModifier);
      }
    }
  };
  function getDescription(description) {
    if (string(description)) {
      return description;
    } else {
      return "condition";
    }
  }
  function validateModifier(modifier, d) {
    argumentIsRequired(modifier.modifier_id, `${d}.modifier_id`, Number);
    argumentIsRequired(modifier.value, `${d}.value`, String);
  }

  // lib/data/validators/publisher.js
  var publisher_default = {
    forCreate: (publisher, description) => {
      const d = getDescription2(description);
      argumentIsRequired(publisher.type, `${d}.type`, Object);
      argumentIsRequired(publisher.type.publisher_type_id, `${d}.type.publisher_type_id`, Number);
      argumentIsRequired(publisher.use_default_recipient, `${d}.use_default_recipient`, Boolean);
      if (publisher.use_default_recipient === void 0 || publisher.use_default_recipient === null) {
        publisher.use_default_recipient = false;
      }
      argumentIsRequired(publisher.use_default_recipient, `${d}.use_default_recipient`, Boolean);
      if (publisher.use_default_recipient) {
        publisher.recipient = null;
      } else {
        argumentIsRequired(publisher.recipient, `${d}.recipient`, String);
      }
      argumentIsOptional(publisher.format, `${d}.format`, String);
      argumentIsOptional(publisher.title, `${d}.title`, String);
    }
  };
  function getDescription2(description) {
    if (string(description)) {
      return description;
    } else {
      return "publisher";
    }
  }

  // lib/data/validators/alert.js
  var validator = {
    forCreate: (alert, description) => {
      const d = getDescription3(description);
      validator.forUser(alert, description);
      argumentIsOptional(alert.template_id, `${d}.template_id`, String);
      argumentIsOptional(alert.alert_type, `${d}.alert_type`, String);
      argumentIsOptional(alert.name, `${d}.name`, String);
      argumentIsOptional(alert.notes, `${d}.notes`, Object);
      argumentIsOptional(alert.user_notes, `${d}.user_notes`, String);
      argumentIsOptional(alert.alert_system_key, `${d}.alert_system_key`, String);
      argumentIsOptional(alert.alert_behavior, `${d}.alert_behavior`, String);
      argumentIsArray(alert.conditions, `${d}.conditions`, condition_default.forCreate);
      if (alert.hasOwnProperty("publishers")) {
        argumentIsArray(alert.publishers, `${d}.publishers`, publisher_default.forCreate);
      }
    },
    forEdit: (alert, description) => {
      const d = getDescription3(description);
      argumentIsRequired(alert.alert_id, `${d}.alert_id`, String);
      validator.forCreate(alert, description);
    },
    forQuery: (alert, description) => {
      const d = getDescription3(description);
      argumentIsRequired(alert, d, Object);
      argumentIsRequired(alert.alert_id, `${d}.alert_id`, String);
    },
    forUser: (alert, description) => {
      const d = getDescription3(description);
      argumentIsRequired(alert, d, Object);
      argumentIsRequired(alert.user_id, `${d}.user_id`, String);
      argumentIsRequired(alert.alert_system, `${d}.alert_system`, String);
    }
  };
  function getDescription3(description) {
    if (string(description)) {
      return description;
    } else {
      return "alert";
    }
  }
  var alert_default = validator;

  // test/specs/validators/alertSpec.js
  describe("When validating an alert object", () => {
    "use strict";
    describe("for queries", () => {
      let alert;
      beforeEach(() => {
        alert = {};
        alert.alert_id = "id";
      });
      it('an object having an "alert_id" property with a string value should be valid', () => {
        expect(() => alert_default.forQuery(alert)).not.toThrow();
      });
    });
  });
})();
