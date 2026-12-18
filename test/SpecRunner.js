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

  // lib/builder/data/Condition.js
  var Condition = class {
    #property;
    #operator;
    constructor(property, operator) {
      this.#property = Object.assign({}, property);
      this.#operator = Object.assign({}, operator);
    }
    get property() {
      return this.#property;
    }
    get operator() {
      return this.#operator;
    }
    toJSON() {
      return {
        property: Object.assign({}, this.#property),
        operator: Object.assign({}, this.#operator)
      };
    }
    toString() {
      return "[Condition]";
    }
  };

  // lib/builder/data/Property.js
  var Property = class {
    #propertyId;
    #target;
    constructor(propertyId, identifier, display) {
      this.#propertyId = propertyId || null;
      this.#target = {};
      this.#target.identifier = identifier || null;
      this.#target.display = display || null;
    }
    get property_id() {
      return this.#propertyId;
    }
    get identifier() {
      return this.#target.identifier;
    }
    get display() {
      return this.#target.display;
    }
    get target() {
      return this.#target;
    }
    toJSON() {
      return {
        property_id: this.#propertyId,
        target: Object.assign({}, this.#target)
      };
    }
    toString() {
      return "[Property]";
    }
  };

  // lib/builder/builders/PropertyBuilder.js
  var PropertyBuilder = class {
    #properties;
    #property;
    constructor(properties2) {
      this.#properties = properties2;
      this.#property = new Property(null, null, null);
    }
    withProperty(property) {
      argumentIsRequired(property, "property", String);
      const selectedProperty = this.#properties.find((item) => property.toLowerCase() === item.accessor.join("").toLowerCase());
      if (!selectedProperty) {
        throw new Error(`Property [ ${property} ] not found.`);
      }
      this.#property = new Property(selectedProperty.property_id, this.#property.identifier, this.#property.display);
      return this;
    }
    withIdentifier(identifier) {
      argumentIsRequired(identifier, "identifier", String);
      this.#property = new Property(this.#property.property_id, identifier, this.#property.display);
      return this;
    }
    withDisplay(display) {
      argumentIsRequired(display, "display", String);
      this.#property = new Property(this.#property.property_id, this.#property.identifier, display);
      return this;
    }
    get property() {
      return this.#property;
    }
    build() {
      return this.#property.toJSON();
    }
    toString() {
      return "[PropertyBuilder]";
    }
  };

  // lib/builder/data/Operator.js
  var Operator = class {
    #operatorId;
    #operand;
    #modifiers;
    constructor(operator_id, operand, modifiers) {
      this.#operatorId = operator_id || null;
      this.#operand = operand || null;
      this.#modifiers = modifiers || [];
    }
    get operator_id() {
      return this.#operatorId;
    }
    get operand() {
      return this.#operand;
    }
    get modifiers() {
      return this.#modifiers;
    }
    toJSON() {
      const operator = {
        operator_id: this.#operatorId,
        operand: this.#operand
      };
      if (this.#modifiers && this.#modifiers.length > 0) {
        operator.modifiers = this.#modifiers;
      }
      return operator;
    }
    toString() {
      return "[Operator]";
    }
  };

  // lib/builder/data/Modifier.js
  var Modifier = class {
    #modifierId;
    #value;
    constructor(modifier_id, value) {
      this.#modifierId = modifier_id || null;
      this.#value = value || null;
    }
    get modifier_id() {
      return this.#modifierId;
    }
    get value() {
      return this.#value;
    }
    toJSON() {
      return {
        modifier_id: this.#modifierId,
        value: this.#value
      };
    }
    toString() {
      return "[Modifier]";
    }
  };

  // lib/builder/builders/ModifierBuilder.js
  var ModifierBuilder = class {
    #modifier;
    constructor() {
      this.#modifier = new Modifier(null, null);
    }
    withModifier(modifier) {
      argumentIsRequired(modifier, "modifier", Number);
      this.#modifier = new Modifier(modifier, this.#modifier.value);
      return this;
    }
    withValue(value) {
      argumentIsRequired(value, "value", String);
      this.#modifier = new Modifier(this.#modifier.modifier_id, value);
      return this;
    }
    get modifier() {
      return this.#modifier;
    }
    build() {
      return this.#modifier.toJSON();
    }
    toString() {
      return "[ModifierBuilder]";
    }
  };

  // lib/builder/builders/OperatorBuilder.js
  var OperatorBuilder = class {
    #operators;
    #operator;
    constructor(operators2) {
      this.#operators = operators2;
      this.#operator = new Operator(null, null, null);
    }
    withOperator(operator) {
      argumentIsRequired(operator, "operator", String);
      const selectedOperator = this.#operators.find((item) => operator.toLowerCase() === item.operator_name.toLowerCase());
      if (!selectedOperator) {
        throw new Error(`Operator [ ${operator} ] not found.`);
      }
      this.#operator = new Operator(selectedOperator.operator_id, this.#operator.operand, this.#operator.modifiers);
      return this;
    }
    withOperand(operand) {
      this.#operator = new Operator(this.#operator.operator_id, operand, this.#operator.modifiers);
      return this;
    }
    withModifierBuilder(callback) {
      argumentIsRequired(callback, "callback", Function);
      const mb = new ModifierBuilder();
      callback(mb);
      const modifier = mb.build();
      this.#operator = new Operator(this.#operator.operator_id, this.#operator.operand, [...this.#operator.modifiers, modifier]);
      return this;
    }
    get operator() {
      return this.#operator;
    }
    build() {
      return this.#operator.toJSON();
    }
    toString() {
      return "[OperatorBuilder]";
    }
  };

  // lib/builder/builders/ConditionBuilder.js
  var ConditionBuilder = class {
    #operators;
    #properties;
    #condition;
    constructor(operators2, properties2) {
      this.#operators = operators2;
      this.#properties = properties2;
      this.#condition = new Condition(null, null);
    }
    get condition() {
      return this.#condition;
    }
    withPropertyBuilder(callback) {
      argumentIsRequired(callback, "callback", Function);
      const pb = new PropertyBuilder(this.#properties);
      callback(pb);
      const property = pb.build();
      this.#condition = new Condition(property, this.#condition.operator);
      return this;
    }
    withOperatorBuilder(callback) {
      argumentIsRequired(callback, "callback", Function);
      const ob = new OperatorBuilder(this.#operators);
      callback(ob);
      const operator = ob.build();
      this.#condition = new Condition(this.#condition.property, operator);
      return this;
    }
    build() {
      const selectedProperty = this.#properties.find((item) => item.property_id === this.#condition.property.property_id);
      if (!selectedProperty) {
        throw new Error(`Property has not been set.`);
      }
      if (this.condition.operator && !selectedProperty.valid_operators.includes(this.condition.operator.operator_id)) {
        throw new Error(`The operator is not valid for the selected property.`);
      }
      return this.#condition.toJSON();
    }
    toString() {
      return "[ConditionBuilder]";
    }
  };

  // lib/builder/data/Publisher.js
  var Publisher = class {
    #type;
    #useDefaultRecipient;
    #recipient;
    #format;
    #title;
    constructor(publisher_type_id, use_default_recipient, recipient, format, title) {
      this.#type = {};
      this.#type.publisher_type_id = publisher_type_id || null;
      this.#useDefaultRecipient = use_default_recipient || false;
      this.#recipient = recipient || null;
      this.#format = format || null;
      this.#title = title || null;
    }
    get type() {
      return this.#type;
    }
    get publisher_type_id() {
      return this.#type.publisher_type_id;
    }
    get use_default_recipient() {
      return this.#useDefaultRecipient;
    }
    get recipient() {
      return this.#recipient;
    }
    get format() {
      return this.#format;
    }
    get title() {
      return this.#title;
    }
    toJSON() {
      return {
        type: Object.assign({}, this.#type),
        recipient: this.#recipient,
        use_default_recipient: this.#useDefaultRecipient,
        format: this.#format,
        title: this.#title
      };
    }
    toString() {
      return "[Publisher]";
    }
  };

  // lib/builder/builders/PublisherBuilder.js
  var PublisherBuilder = class {
    #publisherTypes;
    #publisher;
    constructor(publisherTypes) {
      argumentIsRequired(publisherTypes, "publisherTypes", Array);
      this.#publisherTypes = publisherTypes;
      this.#publisher = new Publisher(null, null, null, null);
    }
    withType(type) {
      argumentIsRequired(type, "type", String);
      const selectedType = this.#publisherTypes.find((defaultType) => type.toLowerCase() === defaultType.transport.toLowerCase());
      if (!selectedType) {
        throw new Error(`Publisher type [ ${type} ] not found.`);
      }
      this.#publisher = new Publisher(selectedType.publisher_type_id, this.#publisher.use_default_recipient, this.#publisher.recipient, this.#publisher.format, this.#publisher.title);
      return this;
    }
    withUseDefaultRecipient() {
      this.#publisher = new Publisher(this.#publisher.publisher_type_id, true, null, this.#publisher.format, this.#publisher.title);
      return this;
    }
    withRecipient(recipient) {
      argumentIsRequired(recipient, "recipient", String);
      this.#publisher = new Publisher(this.#publisher.publisher_type_id, false, recipient, this.#publisher.format, this.#publisher.title);
      return this;
    }
    withFormat(format) {
      argumentIsRequired(format, "format", String);
      this.#publisher = new Publisher(this.#publisher.publisher_type_id, this.#publisher.use_default_recipient, this.#publisher.recipient, format, this.#publisher.title);
      return this;
    }
    withTitle(title) {
      argumentIsRequired(title, "title", String);
      this.#publisher = new Publisher(this.#publisher.publisher_type_id, this.#publisher.use_default_recipient, this.#publisher.recipient, this.#publisher.format, title);
      return this;
    }
    get publisher() {
      return this.#publisher;
    }
    build() {
      return this.#publisher.toJSON();
    }
    toString() {
      return "[PublisherBuilder]";
    }
  };

  // lib/builder/data/Schedule.js
  var Schedule = class {
    #day;
    #time;
    #timezone;
    constructor(day, time, timezone) {
      this.#day = day || null;
      this.#time = time || null;
      this.#timezone = timezone || null;
    }
    get day() {
      return this.#day;
    }
    get time() {
      return this.#time;
    }
    get timezone() {
      return this.#timezone;
    }
    toJSON() {
      return {
        day: this.#day,
        time: this.#time,
        timezone: this.#timezone
      };
    }
    toString() {
      return "[Schedule]";
    }
  };

  // lib/builder/builders/ScheduleBuilder.js
  var ScheduleBuilder = class {
    #schedule;
    constructor() {
      this.#schedule = new Schedule(null, null, null);
    }
    withDay(day) {
      argumentIsRequired(day, "day", String);
      this.#schedule = new Schedule(day, this.#schedule.time, this.#schedule.timezone);
      return this;
    }
    withTime(time) {
      argumentIsRequired(time, "time", String);
      this.#schedule = new Schedule(this.#schedule.day, time, this.#schedule.timezone);
      return this;
    }
    withTimezone(timezone) {
      argumentIsRequired(timezone, "timezone", String);
      this.#schedule = new Schedule(this.#schedule.day, this.#schedule.time, timezone);
      return this;
    }
    get schedule() {
      return this.#schedule;
    }
    build() {
      return this.#schedule.toJSON();
    }
    toString() {
      return "[ScheduleBuilder]";
    }
  };

  // lib/builder/data/Alert.js
  var Alert = class {
    #alertId;
    #name;
    #userId;
    #alertSystem;
    #alertType;
    #userNotes;
    #alertBehavior;
    #conditions;
    #publishers;
    #schedules;
    constructor(alertId, name, userId, alertSystem, alertType, alertBehavior, conditions, publishers, schedules, userNotes) {
      this.#alertId = alertId || null;
      this.#name = name || null;
      this.#userId = userId || null;
      this.#alertSystem = alertSystem || null;
      this.#alertType = alertType || null;
      this.#userNotes = userNotes || null;
      this.#alertBehavior = alertBehavior || "terminate";
      this.#conditions = conditions || [];
      this.#publishers = publishers || [];
      this.#schedules = schedules || [];
    }
    get alert_id() {
      return this.#alertId;
    }
    get user_id() {
      return this.#userId;
    }
    get name() {
      return this.#name;
    }
    get alert_system() {
      return this.#alertSystem;
    }
    get alert_type() {
      return this.#alertType;
    }
    get user_notes() {
      return this.#userNotes;
    }
    get alert_behavior() {
      return this.#alertBehavior;
    }
    get conditions() {
      return this.#conditions;
    }
    get publishers() {
      return this.#publishers;
    }
    get schedules() {
      return this.#schedules;
    }
    toJSON() {
      const alertJson = {
        name: this.#name,
        user_id: this.#userId,
        alert_system: this.#alertSystem,
        alert_type: this.#alertType,
        alert_behavior: this.#alertBehavior,
        user_notes: this.#userNotes,
        conditions: [],
        publishers: [],
        schedules: []
      };
      if (this.#alertId) {
        alertJson.alert_id = this.#alertId;
      }
      if (this.#conditions.length > 0) {
        alertJson.conditions = this.#conditions.map((condition) => {
          return condition;
        });
      }
      if (this.#publishers.length > 0) {
        alertJson.publishers = this.#publishers.map((publisher) => {
          return publisher;
        });
      }
      if (this.#schedules.length > 0) {
        alertJson.schedules = this.#schedules.map((schedule) => {
          return schedule;
        });
      }
      return alertJson;
    }
    toString() {
      return "[Alert]";
    }
  };

  // lib/builder/builders/AlertBuilder.js
  var AlertBuilder = class _AlertBuilder {
    #alert;
    #operators;
    #properties;
    #publishersType;
    constructor(operators2, properties2, publishersType) {
      this.#alert = new Alert();
      this.#operators = operators2;
      this.#properties = properties2;
      this.#publishersType = publishersType;
    }
    get operators() {
      return this.#operators;
    }
    get properties() {
      return this.#properties;
    }
    get publishersType() {
      return this.#publishersType;
    }
    withAlertId(alertId) {
      argumentIsRequired(alertId, "alertId", String);
      this.#alert = new Alert(alertId, this.#alert.name, this.#alert.user_id, this.#alert.alert_system, this.#alert.alert_type, this.#alert.alert_behavior, this.#alert.conditions, this.#alert.publishers, this.#alert.schedules, this.#alert.user_notes);
      return this;
    }
    withName(name) {
      argumentIsRequired(name, "name", String);
      this.#alert = new Alert(this.#alert.alert_id, name, this.#alert.user_id, this.#alert.alert_system, this.#alert.alert_type, this.#alert.alert_behavior, this.#alert.conditions, this.#alert.publishers, this.#alert.schedules, this.#alert.user_notes);
      return this;
    }
    withAlertSystem(alertSystem) {
      argumentIsRequired(alertSystem, "alertSystem", String);
      this.#alert = new Alert(this.#alert.alert_id, this.#alert.name, this.#alert.user_id, alertSystem, this.#alert.alert_type, this.#alert.alert_behavior, this.#alert.conditions, this.#alert.publishers, this.#alert.schedules, this.#alert.user_notes);
      return this;
    }
    withUserId(userId) {
      argumentIsRequired(userId, "userId", String);
      this.#alert = new Alert(this.#alert.alert_id, this.#alert.name, userId, this.#alert.alert_system, this.#alert.alert_type, this.#alert.alert_behavior, this.#alert.conditions, this.#alert.publishers, this.#alert.schedules, this.#alert.user_notes);
      return this;
    }
    withUserNotes(userNotes) {
      argumentIsRequired(userNotes, "userNotes", String);
      this.#alert = new Alert(this.#alert.alert_id, this.#alert.name, this.#alert.user_id, this.#alert.alert_system, this.#alert.alert_type, this.#alert.alert_behavior, this.#alert.conditions, this.#alert.publishers, this.#alert.schedules, userNotes);
      return this;
    }
    withAlertBehavior(alertBehavior) {
      argumentIsRequired(alertBehavior, "alertBehavior", String);
      this.#alert = new Alert(this.#alert.alert_id, this.#alert.name, this.#alert.user_id, this.#alert.alert_system, this.#alert.alert_type, alertBehavior, this.#alert.conditions, this.#alert.publishers, this.#alert.schedules, this.#alert.user_notes);
      return this;
    }
    withAlertType(alertType) {
      argumentIsRequired(alertType, "alertType", String);
      this.#alert = new Alert(this.#alert.alert_id, this.#alert.name, this.#alert.user_id, this.#alert.alert_system, alertType, this.#alert.alert_behavior, this.#alert.conditions, this.#alert.publishers, this.#alert.schedules, this.#alert.user_notes);
      return this;
    }
    withConditionBuilder(callback) {
      argumentIsRequired(callback, "callback", Function);
      const cb = new ConditionBuilder(this.#operators, this.#properties);
      callback(cb);
      const condition = cb.build();
      this.#alert = new Alert(this.#alert.alert_id, this.#alert.name, this.#alert.user_id, this.#alert.alert_system, this.#alert.alert_type, this.#alert.alert_behavior, [...this.#alert.conditions, condition], this.#alert.publishers, this.#alert.schedules, this.#alert.user_notes);
      return this;
    }
    withPublisherBuilder(callback) {
      argumentIsRequired(callback, "callback", Function);
      const pb = new PublisherBuilder(this.#publishersType);
      callback(pb);
      const publisher = pb.build();
      this.#alert = new Alert(this.#alert.alert_id, this.#alert.name, this.#alert.user_id, this.#alert.alert_system, this.#alert.alert_type, this.#alert.alert_behavior, this.#alert.conditions, [...this.#alert.publishers, publisher], this.#alert.schedules, this.#alert.user_notes);
      return this;
    }
    withScheduleBuilder(callback) {
      argumentIsRequired(callback, "callback", Function);
      const sb = new ScheduleBuilder(this.#publishersType);
      callback(sb);
      const schedule = sb.build();
      this.#alert = new Alert(this.#alert.alert_id, this.#alert.name, this.#alert.user_id, this.#alert.alert_system, this.#alert.alert_type, this.#alert.alert_behavior, this.#alert.conditions, this.#alert.publishers, [...this.#alert.schedules, schedule], this.#alert.user_notes);
      return this;
    }
    build() {
      return this.#alert.toJSON();
    }
    static fromJSON(json, operators2, properties2, publishersType) {
      const alertBuilder = new _AlertBuilder(operators2, properties2, publishersType);
      alertBuilder.#alert = new Alert(json.alert_id, json.name, json.user_id, json.alert_system, json.alert_type, json.alert_behavior, json.conditions, json.publishers, json.schedules, json.user_notes);
      return alertBuilder;
    }
    toString() {
      return "[AlertBuilder]";
    }
  };

  // test/specs/builder/AlertBuilderSpec.js
  var operators = [
    { operator_id: 2, operator_name: "greater-than" },
    { operator_id: 3, operator_name: "crosses" }
  ];
  var properties = [
    { property_id: 2, accessor: ["open", "Price"], valid_operators: [2] }
  ];
  var types = [
    { publisher_type_id: 1, transport: "sms" }
  ];
  describe("When constructing a AlertBuilder", () => {
    let alertBuilder;
    beforeEach(() => {
      alertBuilder = new AlertBuilder(operators, properties, types);
    });
    describe("and name is added", () => {
      it("builder should have a name field", () => {
        const name = "test alert name";
        const alert = alertBuilder.withName(name).build();
        expect(alert.name).toEqual(name);
      });
    });
    describe("and alert_system is added", () => {
      it("builder should have an alert_system field", () => {
        const alertSystem = "barchart.com";
        const alert = alertBuilder.withAlertSystem(alertSystem).build();
        expect(alert.alert_system).toEqual(alertSystem);
      });
    });
    describe("and user_id is added", () => {
      it("builder should have an user_id field", () => {
        const userId = "00000000";
        const alert = alertBuilder.withUserId(userId).build();
        expect(alert.user_id).toEqual(userId);
      });
    });
    describe("and user_notes are added", () => {
      it("builder should have an user_notes field", () => {
        const userNotes = "just some notes";
        const alert = alertBuilder.withUserNotes(userNotes).build();
        expect(alert.user_notes).toEqual(userNotes);
      });
    });
    describe("and alert_behavior are added", () => {
      it("builder should have an alert_behavior field", () => {
        const alertBehavior = "schedule";
        const alert = alertBuilder.withAlertBehavior(alertBehavior).build();
        expect(alert.alert_behavior).toEqual(alertBehavior);
      });
    });
    describe("and conditions are added", () => {
      it("builder should have an conditions field", () => {
        const expectedCondition = {
          "property": {
            "property_id": 2,
            "target": {
              "identifier": "TSLA",
              "display": "TSLA-Q"
            }
          },
          "operator": {
            "operator_id": 2,
            "operand": "20",
            "modifiers": [
              {
                "modifier_id": 1,
                "value": "5"
              }
            ]
          }
        };
        const alert = alertBuilder.withConditionBuilder((cb) => {
          cb.withPropertyBuilder((pb) => {
            pb.withProperty("openPrice").withIdentifier("TSLA").withDisplay("TSLA-Q");
          }).withOperatorBuilder((ob) => {
            ob.withOperator("greater-than").withOperand("20").withModifierBuilder((mb) => {
              mb.withModifier(1).withValue("5");
            });
          });
        }).build();
        expect(alert.conditions.length).toEqual(1);
        expect(alert.conditions[0]).toEqual(expectedCondition);
      });
    });
    describe("and publisher are added", () => {
      it("builder should have an publishers field", () => {
        const expectedPublisher = {
          recipient: "375259634424",
          use_default_recipient: false,
          type: {
            publisher_type_id: 1
          },
          format: "hello",
          title: null
        };
        const alert = alertBuilder.withPublisherBuilder((pb) => {
          pb.withRecipient("375259634424").withFormat("hello").withType("sms");
        }).build();
        expect(alert.publishers.length).toEqual(1);
        expect(alert.publishers[0]).toEqual(expectedPublisher);
      });
    });
    describe("and alert builder was exported into JSON, and fromJSON function was executed", () => {
      it("new builder should have the same fields as original builder", () => {
        const name = "test alert name";
        const alertSystem = "barchart.com";
        const alertBehavior = "schedule";
        const userId = "00000000";
        const userNotes = "just some notes";
        const type = "price";
        const alert = alertBuilder.withName(name).withAlertSystem(alertSystem).withUserId(userId).withUserNotes(userNotes).withAlertType(type).withAlertBehavior(alertBehavior).withConditionBuilder((cb) => {
          cb.withPropertyBuilder((pb) => {
            pb.withProperty("openPrice").withIdentifier("TSLA");
          }).withOperatorBuilder((ob) => {
            ob.withOperator("greater-than").withOperand("20").withModifierBuilder((mb) => {
              mb.withModifier(1).withValue("5");
            });
          });
        }).withPublisherBuilder((pb) => {
          pb.withRecipient("375259634424").withFormat("hello").withUseDefaultRecipient().withType("sms");
        }).build();
        const builder = AlertBuilder.fromJSON(alert, operators, properties, types);
        expect(builder.build()).toEqual(alert);
      });
    });
    describe("and set invalid operator", () => {
      it("should throw an error", () => {
        const fn2 = () => {
          alertBuilder.withConditionBuilder((cb) => {
            cb.withPropertyBuilder((pb) => {
              pb.withProperty("openPrice").withIdentifier("TSLA");
            }).withOperatorBuilder((ob) => {
              ob.withOperator("crosses").withOperand("20");
            });
          });
        };
        expect(fn2).toThrow(new Error("The operator is not valid for the selected property."));
      });
    });
    describe("and set unsupported operator", () => {
      it("should throw an error", () => {
        const fn2 = () => {
          alertBuilder.withConditionBuilder((cb) => {
            cb.withPropertyBuilder((pb) => {
              pb.withProperty("openPrice").withIdentifier("TSLA");
            }).withOperatorBuilder((ob) => {
              ob.withOperator("unknown").withOperand("20");
            });
          });
        };
        expect(fn2).toThrow(new Error("Operator [ unknown ] not found."));
      });
    });
    describe("and set unsupported property", () => {
      it("should throw an error", () => {
        const fn2 = () => {
          alertBuilder.withConditionBuilder((cb) => {
            cb.withPropertyBuilder((pb) => {
              pb.withProperty("unknown").withIdentifier("TSLA");
            }).withOperatorBuilder((ob) => {
              ob.withOperator("greater-than").withOperand("20");
            });
          });
        };
        expect(fn2).toThrow(new Error("Property [ unknown ] not found."));
      });
    });
    describe("and set unsupported publisher type", () => {
      it("should throw an error", () => {
        const fn2 = () => {
          alertBuilder.withPublisherBuilder((pb) => {
            pb.withRecipient("375259634424").withFormat("hello").withType("unknown");
          });
        };
        expect(fn2).toThrow(new Error("Publisher type [ unknown ] not found."));
      });
    });
  });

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
