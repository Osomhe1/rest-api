import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator';

export class Matches {
  static Match(target: string, validationOptions: ValidationOptions) {
    return (object: object, propertyName: string) => {
      registerDecorator({
        name: 'Match',
        target: object.constructor,
        propertyName: propertyName,
        constraints: [target],
        options: validationOptions,
        validator: {
          validate(value: any, args: ValidationArguments) {
            const [relatedPropertyName] = args.constraints;
            const relatedValue = (args.object as any)[relatedPropertyName];
            return value === relatedValue;
          },
        },
      });
    };
  }
}
