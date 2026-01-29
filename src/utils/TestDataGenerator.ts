// AI assisted development
/**
 * TestDataGenerator - Generate random test data
 */
export class TestDataGenerator {
  /**
   * Generate random string
   */
  static randomString(length = 10): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Generate random number between min and max
   */
  static randomNumber(min = 1, max = 1000): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /**
   * Generate random email
   */
  static randomEmail(domain = 'test.com'): string {
    return `test_${this.randomString(8).toLowerCase()}_${Date.now()}@${domain}`;
  }

  /**
   * Generate random phone number
   */
  static randomPhone(): string {
    return `+1${this.randomNumber(2000000000, 9999999999)}`;
  }

  /**
   * Generate random UUID
   */
  static uuid(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  /**
   * Generate random date between two dates
   */
  static randomDate(start: Date, end: Date): Date {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  }

  /**
   * Generate random future date
   */
  static futureDate(daysFromNow = 30): Date {
    const date = new Date();
    date.setDate(date.getDate() + this.randomNumber(1, daysFromNow));
    return date;
  }

  /**
   * Generate random past date
   */
  static pastDate(daysAgo = 30): Date {
    const date = new Date();
    date.setDate(date.getDate() - this.randomNumber(1, daysAgo));
    return date;
  }

  /**
   * Generate random boolean
   */
  static randomBoolean(): boolean {
    return Math.random() >= 0.5;
  }

  /**
   * Pick random item from array
   */
  static randomFromArray<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
  }

  /**
   * Generate random first name
   */
  static firstName(): string {
    const names = ['John', 'Jane', 'Mike', 'Sarah', 'David', 'Emily', 'James', 'Emma'];
    return this.randomFromArray(names);
  }

  /**
   * Generate random last name
   */
  static lastName(): string {
    const names = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis'];
    return this.randomFromArray(names);
  }

  /**
   * Generate random full name
   */
  static fullName(): string {
    return `${this.firstName()} ${this.lastName()}`;
  }

  /**
   * Generate random address
   */
  static address(): { street: string; city: string; state: string; zip: string } {
    const streets = ['Main St', 'Oak Ave', 'Pine Rd', 'Elm St', 'Cedar Ln'];
    const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'];
    const states = ['NY', 'CA', 'IL', 'TX', 'AZ'];

    return {
      street: `${this.randomNumber(100, 9999)} ${this.randomFromArray(streets)}`,
      city: this.randomFromArray(cities),
      state: this.randomFromArray(states),
      zip: this.randomNumber(10000, 99999).toString(),
    };
  }

  /**
   * Generate random password
   */
  static password(length = 12): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%';
    return Array.from({ length }, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
  }

  /**
   * Generate timestamp-based unique ID
   */
  static uniqueId(prefix = ''): string {
    return `${prefix}${Date.now()}_${this.randomString(4)}`;
  }
}
