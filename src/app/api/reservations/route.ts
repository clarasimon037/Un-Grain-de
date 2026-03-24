import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/reservations - Get all reservations
export async function GET() {
  try {
    const reservations = await db.reservation.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json({ success: true, data: reservations });
  } catch (error) {
    console.error('Error fetching reservations:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch reservations' },
      { status: 500 }
    );
  }
}

// POST /api/reservations - Create a new reservation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const {
      name,
      email,
      phone,
      date,
      time,
      guests,
      occasion,
      allergies,
      notes
    } = body;

    // Validate required fields
    if (!name || !email || !date || !time || !guests) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create reservation
    const reservation = await db.reservation.create({
      data: {
        name,
        email,
        phone: phone || '',
        date,
        time,
        guests: parseInt(guests),
        occasion: occasion || null,
        allergies: allergies || null,
        notes: notes || null,
        status: 'pending'
      }
    });

    return NextResponse.json({
      success: true,
      data: reservation,
      message: 'Réservation créée avec succès'
    });
  } catch (error) {
    console.error('Error creating reservation:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create reservation' },
      { status: 500 }
    );
  }
}

// PUT /api/reservations - Update reservation status
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status } = body;

    const reservation = await db.reservation.update({
      where: { id },
      data: { status }
    });

    return NextResponse.json({
      success: true,
      data: reservation
    });
  } catch (error) {
    console.error('Error updating reservation:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update reservation' },
      { status: 500 }
    );
  }
}

// DELETE /api/reservations - Delete a reservation
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Reservation ID required' },
        { status: 400 }
      );
    }

    await db.reservation.delete({
      where: { id }
    });

    return NextResponse.json({
      success: true,
      message: 'Reservation deleted'
    });
  } catch (error) {
    console.error('Error deleting reservation:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete reservation' },
      { status: 500 }
    );
  }
}
