import { SpecReporter, StacktraceOption, DisplayProcessor } from 'jasmine-spec-reporter';

class CustomProcessor extends DisplayProcessor {
  public displayJasmineStarted(info: jasmine.JasmineStartedInfo, log: string): string {
    return `${log}`;
  }
}

jasmine.getEnv().clearReporters();
jasmine.getEnv().addReporter(
  new SpecReporter({
    spec: {
      displayStacktrace: StacktraceOption.RAW,
      displaySuccessful: true,
      displayFailed: true,
      displayPending: true,
    },
    customProcessors: [CustomProcessor],
  }) as any
);