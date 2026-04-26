# API Usage Examples

## Chat Endpoint

### Send a Message
```bash
curl -X POST http://localhost:5000/api/chat/message \
  -H "Content-Type: application/json" \
  -H "X-Session-ID: session-123" \
  -d '{
    "message": "Tell me about your AI projects",
    "context": {
      "language": "en",
      "timezone": "Asia/Jakarta"
    }
  }'