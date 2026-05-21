import { trace, type Span } from '@opentelemetry/api';
import { registerInstrumentations } from '@opentelemetry/instrumentation';
import { getWebAutoInstrumentations } from '@opentelemetry/auto-instrumentations-web';
import { ZoneContextManager } from '@opentelemetry/context-zone';
import {
  ConsoleSpanExporter,
  SimpleSpanProcessor,
  WebTracerProvider
} from '@opentelemetry/sdk-trace-web';

let telemetryInitialized = false;

export const initTelemetry = () => {
  if (telemetryInitialized) {
    return;
  }

  const provider = new WebTracerProvider();
  if (import.meta.env.DEV) {
    provider.addSpanProcessor(new SimpleSpanProcessor(new ConsoleSpanExporter()));
  }

  provider.register({
    contextManager: new ZoneContextManager()
  });

  registerInstrumentations({
    instrumentations: [getWebAutoInstrumentations()]
  });

  telemetryInitialized = true;
};

export const withUiSpan = async <T>(name: string, action: () => Promise<T>) => {
  const tracer = trace.getTracer('reservation-portal');
  return tracer.startActiveSpan(name, async (span: Span) => {
    try {
      return await action();
    } finally {
      span.end();
    }
  });
};
