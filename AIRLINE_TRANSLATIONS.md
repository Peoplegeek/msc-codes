# Airline Name Translations

## Airlines Found in Data

The following airlines appear in the flight data:

### International Airlines:
1. **Turkish Airlines** → **خطوط هوایی ترکیه**
   - Code: TK
   - Used in: Baghdad and Tehran routes

2. **Emirates** → **امارات**
   - Code: EK
   - Major Gulf carrier

3. **Pegasus Airlines** → **خطوط هوایی پگاسوس**
   - Code: PC
   - Turkish low-cost carrier

4. **Qatar Airways** → **خطوط هوایی قطر**
   - Code: QR
   - Gulf carrier

### Iranian Airlines:
1. **Mahan Air** → **هواپیمایی ماهان**
   - Code: W5
   - Major Iranian airline

2. **Iran Air** → **هواپیمایی ایران**
   - Code: IR
   - National carrier of Iran

## Translation Implementation

Added to `utils/data-translations.ts`:
```typescript
// Airlines
'Turkish Airlines': 'خطوط هوایی ترکیه',
'Emirates': 'امارات',
'Pegasus Airlines': 'خطوط هوایی پگاسوس',
'Qatar Airways': 'خطوط هوایی قطر',
'Mahan Air': 'هواپیمایی ماهان',
'Iran Air': 'هواپیمایی ایران',
```

Updated `use-translated-data.ts` to include:
```typescript
airline: translateDataField(flight.airline, locale.value)
```

## Visual Examples

### FlightCard Display

**English (Iraqi)**:
```
Turkish Airlines TK 330
Baghdad → Istanbul
3h 15m
```

**Farsi (Iranian)**:
```
خطوط هوایی ترکیه TK 330
بغداد → استانبول
۳ ساعت ۱۵ دقیقه
```

### PackageCard Display

**English (Iraqi)**:
```
✈️ Flight
Emirates EK 941
Baghdad → Istanbul
```

**Farsi (Iranian)**:
```
✈️ پرواز
امارات EK 941
بغداد → استانبول
```

## Complete Translation Coverage

### Flight Information Now Fully Translated:
- ✅ Airline names
- ✅ Departure city
- ✅ Arrival city
- ✅ Duration format
- ✅ Baggage specifications
- ✅ Amenities
- ✅ Features
- ✅ Tags

## Flight Numbers Kept in Original

Flight numbers (e.g., TK 330, EK 941) are **kept in their original format** as they are:
- International standards
- Used for booking and tracking
- Recognized globally
- Not meant to be translated

## Testing

### Iranian Culture ✅
```
خطوط هوایی ترکیه TK 330
بغداد → استانبول
۰۸:۳۰ ────► ۱۱:۴۵
۳ ساعت ۱۵ دقیقه
مستقیم
```

### Iraqi Culture ✅
```
Turkish Airlines TK 330
Baghdad → Istanbul
08:30 ────► 11:45
3h 15m
Direct
```

## All Airlines Confirmed

Verified all 6 airlines in the flight data have Farsi translations:
1. ✅ Turkish Airlines → خطوط هوایی ترکیه
2. ✅ Emirates → امارات
3. ✅ Pegasus Airlines → خطوط هوایی پگاسوس
4. ✅ Qatar Airways → خطوط هوایی قطر
5. ✅ Mahan Air → هواپیمایی ماهان
6. ✅ Iran Air → هواپیمایی ایران

All airline names will now display in Farsi for Iranian participants!

