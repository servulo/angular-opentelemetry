import { WebTracerProvider } from '@opentelemetry/sdk-trace-web';
import { BatchSpanProcessor, ConsoleSpanExporter, SimpleSpanProcessor } from '@opentelemetry/sdk-trace-base';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { registerInstrumentations } from '@opentelemetry/instrumentation';
import { DocumentLoadInstrumentation } from '@opentelemetry/instrumentation-document-load';
import { UserInteractionInstrumentation } from '@opentelemetry/instrumentation-user-interaction';
import { FetchInstrumentation } from '@opentelemetry/instrumentation-fetch';
import { XMLHttpRequestInstrumentation } from '@opentelemetry/instrumentation-xml-http-request';

// Create the OTLP Trace Exporter (replace with your Jaeger/OTel Collector endpoint if needed)
const exporter = new OTLPTraceExporter({
  url: 'http://localhost:14318/v1/traces',
});

// Create the Console Trace Exporter
const consoleSpanExporter = new ConsoleSpanExporter();

// Create the Console Trace Exporter
const consoleSpanProcessor = new SimpleSpanProcessor(consoleSpanExporter);

// Create the BatchSpanProcessor
const spanProcessor = new BatchSpanProcessor(exporter);

// Create and configure the tracer provider with the span processor
const provider = new WebTracerProvider({
  spanProcessors: [spanProcessor, consoleSpanProcessor]
});

// Register the provider globally (required for instrumentations to work)
provider.register();

// Register auto-instrumentations
registerInstrumentations({
  tracerProvider: provider,
  instrumentations: [
    new DocumentLoadInstrumentation(),
    new UserInteractionInstrumentation(),
    new FetchInstrumentation(),
    new XMLHttpRequestInstrumentation(),
  ],
});

// Export the tracer for manual/custom spans if needed
export const tracer = provider.getTracer('angular-app');